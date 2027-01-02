"use client";

import { useEffect, useRef } from "react";

/**
 * CursorParticleTrail — fluid light-blue snowfall
 *
 * Instead of emitting independent falling dots, the cursor stirs a coarse
 * 2D velocity field (semi-Lagrangian self-advection + decay). Moving the
 * pointer injects a directional push and counter-rotating vortex pairs along
 * the pointer path, scaled by cursor speed. Snowflakes and soft icy mist are
 * advected by that wake plus a time-varying divergence-free curl field, so
 * they curve, swirl and disperse organically before settling into a fall.
 *
 * A sparse ambient snowfall shares the same flow field, so the whole page
 * subtly reacts to the cursor's wake.
 *
 * Performance notes:
 * - Fixed particle pools and reusable typed arrays for the velocity field.
 * - Snowflake sprites (round, soft mist, two six-arm crystal variants) are
 *   pre-rendered once per palette colour and blitted with drawImage.
 * - Desktop uses pointer hover; touch and pen drags stir the same wake, and a
 *   tap leaves a small puff. Passive touch listeners keep the trail following
 *   the finger during native scrolling without ever blocking it. Ambient snow
 *   runs everywhere (lighter on coarse pointers).
 * - Disabled for reduced-motion; pauses when the tab is hidden. No React state
 *   is used, so the component never re-renders.
 * - WebGL was evaluated and not needed: ~50×33 field cells + ~420 sprites stay
 *   well inside a 60 fps Canvas 2D budget without adding a dependency.
 */

const MAX_TRAIL = 420;
const MAX_AMBIENT = 60;
const MAX_PER_FRAME = 10;
const MAX_DPR = 2;
const SPRITE_SIZE = 64;
const CELL = 28;
const TAU = Math.PI * 2;
const DYE_DECAY = 0.85;
const DYE_MAX_ALPHA = 70; // 0–255, restrained icy mist (~27%)

const DUST = 0;
const ROUND = 1;
const CRYSTAL = 2;

/**
 * Devronic palette (electric-300/400, cyana-300/400, royal-300) + requested
 * light-blue tones. Light sections lean on deeper blues for legibility on
 * white/mist; dark sections shift to sky/icy tones. No pure white flakes.
 */
const PALETTE: Record<"light" | "dark", readonly string[]> = {
  light: ["#60A5FA", "#38BDF8", "#2E9BFF", "#7DD3FC", "#BAE6FD"],
  dark: ["#7DD3FC", "#60A5FA", "#BAE6FD", "#4DD8F0", "#38BDF8"],
};
const PALETTE_WEIGHTS = [0.32, 0.24, 0.18, 0.16, 0.1];

type Tone = "light" | "dark";
type Kind = "trail" | "ambient";

type Particle = {
  active: boolean;
  kind: Kind;
  type: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  age: number;
  life: number;
  depth: number;
  // Flow-field coupling.
  response: number;
  coupling: number;
  air: number;
  terminal: number;
  // Individual flutter / sway.
  swayAmp: number;
  swayFreq: number;
  swayPhase: number;
  rotation: number;
  rotationSpeed: number;
  tone: Tone;
  colorIndex: number;
  variant: number;
};

function hexToRgb(hex: string): [number, number, number] {
  const value = hex.replace("#", "");
  const int = Number.parseInt(value, 16);
  return [(int >> 16) & 255, (int >> 8) & 255, int & 255];
}

/** Parse a CSS hex colour, returning null for anything malformed. */
function parseHex(value: string): [number, number, number] | null {
  const match = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(value.trim());
  if (!match) return null;
  let hex = match[1];
  if (hex.length === 3) {
    hex = hex
      .split("")
      .map((c) => c + c)
      .join("");
  }
  return hexToRgb(`#${hex}`);
}

/** Soft round snowball: crisp centre, gentle halo. */
function createRoundSprite(hex: string): HTMLCanvasElement {
  const [r, g, b] = hexToRgb(hex);
  const sprite = document.createElement("canvas");
  sprite.width = SPRITE_SIZE;
  sprite.height = SPRITE_SIZE;
  const sctx = sprite.getContext("2d");
  if (!sctx) return sprite;

  const half = SPRITE_SIZE / 2;
  const gradient = sctx.createRadialGradient(half, half, 0, half, half, half);
  gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, 1)`);
  gradient.addColorStop(0.3, `rgba(${r}, ${g}, ${b}, 0.96)`);
  gradient.addColorStop(0.44, `rgba(${r}, ${g}, ${b}, 0.58)`);
  gradient.addColorStop(0.62, `rgba(${r}, ${g}, ${b}, 0.17)`);
  gradient.addColorStop(0.82, `rgba(${r}, ${g}, ${b}, 0.04)`);
  gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

  sctx.fillStyle = gradient;
  sctx.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE);
  return sprite;
}

/**
 * Delicate six-armed snow crystal with a restrained halo.
 * variant 0: two branch pairs; variant 1: three branch pairs + inner ring.
 */
function createCrystalSprite(hex: string, variant: 0 | 1): HTMLCanvasElement {
  const [r, g, b] = hexToRgb(hex);
  const rgba = (alpha: number) => `rgba(${r}, ${g}, ${b}, ${alpha})`;

  const sprite = document.createElement("canvas");
  sprite.width = SPRITE_SIZE;
  sprite.height = SPRITE_SIZE;
  const sctx = sprite.getContext("2d");
  if (!sctx) return sprite;

  const half = SPRITE_SIZE / 2;

  const halo = sctx.createRadialGradient(half, half, 0, half, half, half);
  halo.addColorStop(0, rgba(0.26));
  halo.addColorStop(0.34, rgba(0.11));
  halo.addColorStop(0.68, rgba(0.025));
  halo.addColorStop(1, rgba(0));
  sctx.fillStyle = halo;
  sctx.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE);

  const armLen = half * 0.8;
  const branchAngle = Math.PI / 3;

  sctx.translate(half, half);
  sctx.strokeStyle = rgba(0.96);
  sctx.fillStyle = rgba(0.96);
  sctx.lineCap = "round";
  sctx.lineJoin = "round";
  sctx.lineWidth = SPRITE_SIZE * (variant === 0 ? 0.068 : 0.06);

  const branches: ReadonlyArray<readonly [number, number]> =
    variant === 0
      ? [
          [0.5, 0.26],
          [0.78, 0.2],
        ]
      : [
          [0.4, 0.22],
          [0.64, 0.24],
          [0.86, 0.15],
        ];

  for (let i = 0; i < 6; i++) {
    sctx.save();
    sctx.rotate((Math.PI / 3) * i);

    sctx.beginPath();
    sctx.moveTo(0, 0);
    sctx.lineTo(armLen, 0);
    sctx.stroke();

    for (let j = 0; j < branches.length; j++) {
      const pos = branches[j][0];
      const len = branches[j][1];
      const bx = armLen * pos;
      const bl = armLen * len;
      sctx.beginPath();
      sctx.moveTo(bx, 0);
      sctx.lineTo(bx + Math.cos(branchAngle) * bl, Math.sin(branchAngle) * bl);
      sctx.moveTo(bx, 0);
      sctx.lineTo(bx + Math.cos(-branchAngle) * bl, Math.sin(-branchAngle) * bl);
      sctx.stroke();
    }

    if (variant === 1) {
      // Small inner hexagon links the arms into a more crystalline silhouette.
      const ringR = armLen * 0.17;
      sctx.beginPath();
      for (let k = 0; k <= 6; k++) {
        const a = (Math.PI / 3) * k;
        const px = Math.cos(a) * ringR;
        const py = Math.sin(a) * ringR;
        if (k === 0) sctx.moveTo(px, py);
        else sctx.lineTo(px, py);
      }
      sctx.stroke();
    }

    sctx.restore();
  }

  sctx.beginPath();
  sctx.arc(0, 0, SPRITE_SIZE * 0.048, 0, TAU);
  sctx.fill();

  return sprite;
}

/** Parses computed rgb()/rgba() and modern space-separated syntax. */
function parseColor(color: string): { alpha: number; luminance: number } | null {
  const match = color.match(/rgba?\(([^)]+)\)/);
  if (!match) return null;
  const parts = match[1]
    .split(/[\s,/]+/)
    .filter(Boolean)
    .map(Number);
  if (parts.length < 3 || parts.some(Number.isNaN)) return null;
  const [r, g, b] = parts;
  const alpha = parts.length >= 4 ? parts[3] : 1;
  return { alpha, luminance: (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 };
}

/**
 * Short-lived per-element cache so tone detection stays cheap while moving,
 * while still picking up background changes (e.g. navbar on scroll).
 */
const TONE_CACHE_TTL = 1000;
const toneCache = new WeakMap<Element, { dark: boolean; at: number }>();

/** Walks up from the element under the cursor to find its effective background. */
function isDarkBackgroundAt(x: number, y: number, now: number): boolean {
  const el = document.elementFromPoint(x, y);
  if (!el) return false;
  const cached = toneCache.get(el);
  if (cached && now - cached.at < TONE_CACHE_TTL) return cached.dark;

  let dark = false;
  let node: Element | null = el;
  while (node && node !== document.documentElement) {
    const parsed = parseColor(getComputedStyle(node).backgroundColor);
    if (parsed && parsed.alpha > 0.55) {
      dark = parsed.luminance < 0.42;
      break;
    }
    node = node.parentElement;
  }
  toneCache.set(el, { dark, at: now });
  return dark;
}

function smoothstep(t: number): number {
  return t * t * (3 - 2 * t);
}

function createParticle(): Particle {
  return {
    active: false,
    kind: "trail",
    type: ROUND,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    size: 2,
    opacity: 0.6,
    age: 0,
    life: 2,
    depth: 1,
    response: 5,
    coupling: 1,
    air: 1,
    terminal: 40,
    swayAmp: 12,
    swayFreq: 2,
    swayPhase: 0,
    rotation: 0,
    rotationSpeed: 0,
    tone: "light",
    colorIndex: 0,
    variant: 0,
  };
}

export default function CursorParticleTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarseQuery = window.matchMedia("(pointer: coarse)");

    type SpriteSet = {
      round: HTMLCanvasElement[];
      crystal: HTMLCanvasElement[][];
    };
    const buildSprites = (palette: readonly string[]): SpriteSet => ({
      round: palette.map(createRoundSprite),
      crystal: palette.map((hex) => [createCrystalSprite(hex, 0), createCrystalSprite(hex, 1)]),
    });
    // Palette lives in globals.css (theme tokens) so brand colours stay
    // centralised; the hardcoded PALETTE values remain as SSR-safe fallbacks.
    const readPalette = (tone: Tone): readonly string[] => {
      const styles = getComputedStyle(document.documentElement);
      return PALETTE[tone].map((fallback, i) => {
        const value = styles.getPropertyValue(`--particle-on-${tone}-${i + 1}`).trim();
        return /^#[0-9a-f]{3,8}$/i.test(value) ? value : fallback;
      });
    };
    let sprites: Record<Tone, SpriteSet> = {
      light: buildSprites(readPalette("light")),
      dark: buildSprites(readPalette("dark")),
    };

    type Mist = {
      from: [number, number, number];
      to: [number, number, number];
      maxAlpha: number;
    };
    const readMist = (): Mist => {
      const styles = getComputedStyle(document.documentElement);
      const from = parseHex(styles.getPropertyValue("--particle-mist-from")) ?? [96, 165, 250];
      const to = parseHex(styles.getPropertyValue("--particle-mist-to")) ?? [56, 189, 248];
      const alpha = Number.parseInt(
        styles.getPropertyValue("--particle-mist-alpha").trim(),
        10,
      );
      return {
        from,
        to,
        maxAlpha: Number.isFinite(alpha) ? alpha : DYE_MAX_ALPHA,
      };
    };
    let mist = readMist();

    // Re-read theme-driven palettes when the html theme class changes so
    // toggling light/dark swaps particles and mist to the right palette.
    const refreshThemeAssets = () => {
      sprites = {
        light: buildSprites(readPalette("light")),
        dark: buildSprites(readPalette("dark")),
      };
      mist = readMist();
    };
    const themeObserver = new MutationObserver(refreshThemeAssets);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const trail: Particle[] = Array.from({ length: MAX_TRAIL }, createParticle);
    const ambient: Particle[] = Array.from({ length: MAX_AMBIENT }, createParticle);
    let ringIndex = 0;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let running = false;
    let lastTime = 0;
    let carry = 0;
    let idleCarry = 0;
    let elapsed = 0;

    let tone: Tone = "light";
    let lastToneCheck = 0;
    let lastBurst = 0;
    let ambientToneCursor = 0;
    let ambientCount = MAX_AMBIENT;
    let activePenId: number | null = null;
    let activeFingerId: number | null = null;

    // --- Wake velocity field (px/s), coarse grid over the viewport ---------
    let cols = 2;
    let rows = 2;
    let fieldX = new Float32Array(4);
    let fieldY = new Float32Array(4);
    let tmpX = new Float32Array(4);
    let tmpY = new Float32Array(4);
    // Scalar mist/density field advected by the same wake (rendered as soft dye).
    let dye = new Float32Array(4);
    let tmpDye = new Float32Array(4);
    let dyeCanvas: HTMLCanvasElement | null = null;
    let dyeCtx: CanvasRenderingContext2D | null = null;
    let dyeImage: ImageData | null = null;

    const pointer = {
      x: 0,
      y: 0,
      lastX: 0,
      lastY: 0,
      vx: 0,
      vy: 0,
      inside: false,
      lastMove: 0,
    };

    // Smoothed movement direction for turn detection.
    let dirX = 0;
    let dirY = 0;
    let hasDir = false;

    // Reusable scratch values (avoid per-frame allocation).
    const flowSample = { x: 0, y: 0 };
    const curlSample = { x: 0, y: 0 };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.max(2, Math.ceil(width / CELL) + 1);
      rows = Math.max(2, Math.ceil(height / CELL) + 1);
      const size = cols * rows;
      fieldX = new Float32Array(size);
      fieldY = new Float32Array(size);
      tmpX = new Float32Array(size);
      tmpY = new Float32Array(size);
      dye = new Float32Array(size);
      tmpDye = new Float32Array(size);

      if (!dyeCanvas) {
        dyeCanvas = document.createElement("canvas");
        dyeCtx = dyeCanvas.getContext("2d");
      }
      if (dyeCanvas && dyeCtx) {
        dyeCanvas.width = cols;
        dyeCanvas.height = rows;
        dyeImage = dyeCtx.createImageData(cols, rows);
      }
    };

    /**
     * Semi-Lagrangian self-advection + exponential decay of the wake field.
     * Advecting the field by itself lets injected vortices curl and linger.
     */
    const advectField = (dt: number) => {
      const decay = Math.exp(-dt * 1.05);
      const dyeDecay = Math.exp(-dt * DYE_DECAY);
      const dtCells = dt / CELL;
      const maxI = cols - 1;
      const maxJ = rows - 1;

      for (let j = 0; j < rows; j++) {
        const row = j * cols;
        for (let i = 0; i < cols; i++) {
          const idx = row + i;
          const vx = fieldX[idx];
          const vy = fieldY[idx];

          let sx = i - vx * dtCells;
          let sy = j - vy * dtCells;
          if (sx < 0) sx = 0;
          else if (sx > maxI) sx = maxI;
          if (sy < 0) sy = 0;
          else if (sy > maxJ) sy = maxJ;

          const ix = Math.min(maxI - 1, Math.floor(sx));
          const iy = Math.min(maxJ - 1, Math.floor(sy));
          const fx = sx - ix;
          const fy = sy - iy;
          const p = iy * cols + ix;
          const w00 = (1 - fx) * (1 - fy);
          const w10 = fx * (1 - fy);
          const w01 = (1 - fx) * fy;
          const w11 = fx * fy;

          tmpX[idx] =
            (fieldX[p] * w00 + fieldX[p + 1] * w10 + fieldX[p + cols] * w01 + fieldX[p + cols + 1] * w11) *
            decay;
          tmpY[idx] =
            (fieldY[p] * w00 + fieldY[p + 1] * w10 + fieldY[p + cols] * w01 + fieldY[p + cols + 1] * w11) *
            decay;
          // Dye is carried by the same back-trace, so the mist curls with the wake.
          tmpDye[idx] =
            (dye[p] * w00 + dye[p + 1] * w10 + dye[p + cols] * w01 + dye[p + cols + 1] * w11) *
            dyeDecay;
        }
      }

      const swapX = fieldX;
      fieldX = tmpX;
      tmpX = swapX;
      const swapY = fieldY;
      fieldY = tmpY;
      tmpY = swapY;
      const swapDye = dye;
      dye = tmpDye;
      tmpDye = swapDye;
    };

    /**
     * Injects a wake along the pointer segment: a forward push plus paired
     * vortices on either side. Faster cursor → stronger, wider disturbance.
     */
    const injectWake = (
      x0: number,
      y0: number,
      x1: number,
      y1: number,
      dx: number,
      dy: number,
      speed: number,
      dt: number,
    ) => {
      const cappedSpeed = Math.min(speed, 1500);
      if (cappedSpeed < 18) return;

      const speedFactor = Math.min(cappedSpeed / 1100, 1);
      const sigma = 30 + speedFactor * 58;
      const radius = sigma * 2.3;
      const push = cappedSpeed * 0.6;
      const swirl = cappedSpeed * 0.58;
      const inv2sig2 = 1 / (2 * sigma * sigma);
      const gain = Math.min(0.5, dt * 18);
      const dyeAdd = (0.016 + speedFactor * 0.105) * Math.min(1.6, dt * 60);

      const minI = Math.max(0, Math.floor((Math.min(x0, x1) - radius) / CELL));
      const maxI = Math.min(cols - 1, Math.ceil((Math.max(x0, x1) + radius) / CELL));
      const minJ = Math.max(0, Math.floor((Math.min(y0, y1) - radius) / CELL));
      const maxJ = Math.min(rows - 1, Math.ceil((Math.max(y0, y1) + radius) / CELL));

      const len2 = dx * dx + dy * dy || 1;
      const dirUnitX = dx / Math.sqrt(len2);
      const dirUnitY = dy / Math.sqrt(len2);

      for (let j = minJ; j <= maxJ; j++) {
        const cy = (j + 0.5) * CELL;
        const row = j * cols;
        for (let i = minI; i <= maxI; i++) {
          const cx = (i + 0.5) * CELL;

          let t = ((cx - x0) * dx + (cy - y0) * dy) / len2;
          if (t < 0) t = 0;
          else if (t > 1) t = 1;
          const rx = cx - (x0 + dx * t);
          const ry = cy - (y0 + dy * t);
          const d2 = rx * rx + ry * ry;
          const w = Math.exp(-d2 * inv2sig2);
          if (w < 0.012) continue;

          // Signed lateral side → opposite spin on each side of the path,
          // forming a wake of counter-rotating vortices.
          const side = dirUnitX * ry - dirUnitY * rx >= 0 ? 1 : -1;
          const rInv = 1 / (Math.sqrt(d2) + 6);
          const tx = -ry * rInv * side;
          const ty = rx * rInv * side;

          const desiredVx = dirUnitX * push + tx * swirl;
          const desiredVy = dirUnitY * push + ty * swirl;

          const idx = row + i;
          const k = w * gain;
          fieldX[idx] += (desiredVx - fieldX[idx]) * k;
          fieldY[idx] += (desiredVy - fieldY[idx]) * k;

          const nextDye = dye[idx] + w * dyeAdd;
          dye[idx] = nextDye > 1.2 ? 1.2 : nextDye;
        }
      }
    };

    /** Soft circular puff of mist (used while the cursor rests or appears). */
    const addDyeBlob = (x: number, y: number, radius: number, amount: number) => {
      const inv2sig2 = 1 / (2 * radius * radius);
      const minI = Math.max(0, Math.floor((x - radius * 2.2) / CELL));
      const maxI = Math.min(cols - 1, Math.ceil((x + radius * 2.2) / CELL));
      const minJ = Math.max(0, Math.floor((y - radius * 2.2) / CELL));
      const maxJ = Math.min(rows - 1, Math.ceil((y + radius * 2.2) / CELL));
      for (let j = minJ; j <= maxJ; j++) {
        const cy = (j + 0.5) * CELL;
        const row = j * cols;
        for (let i = minI; i <= maxI; i++) {
          const cx = (i + 0.5) * CELL;
          const dx = cx - x;
          const dy = cy - y;
          const w = Math.exp(-(dx * dx + dy * dy) * inv2sig2);
          if (w < 0.015) continue;
          const idx = row + i;
          const next = dye[idx] + w * amount;
          dye[idx] = next > 1.3 ? 1.3 : next;
        }
      }
    };

    /** Bilinear sample of the wake field into flowSample. */
    const sampleField = (x: number, y: number) => {
      const gx = x / CELL - 0.5;
      const gy = y / CELL - 0.5;
      let ix = Math.floor(gx);
      let iy = Math.floor(gy);
      if (ix < 0) ix = 0;
      else if (ix > cols - 2) ix = cols - 2;
      if (iy < 0) iy = 0;
      else if (iy > rows - 2) iy = rows - 2;
      const fx = Math.min(1, Math.max(0, gx - ix));
      const fy = Math.min(1, Math.max(0, gy - iy));
      const p = iy * cols + ix;
      const w00 = (1 - fx) * (1 - fy);
      const w10 = fx * (1 - fy);
      const w01 = (1 - fx) * fy;
      const w11 = fx * fy;

      flowSample.x =
        fieldX[p] * w00 + fieldX[p + 1] * w10 + fieldX[p + cols] * w01 + fieldX[p + cols + 1] * w11;
      flowSample.y =
        fieldY[p] * w00 + fieldY[p + 1] * w10 + fieldY[p + cols] * w01 + fieldY[p + cols + 1] * w11;
    };

    /**
     * Divergence-free ambient curl field (stream-function derivatives).
     * Shared by all particles so neighbouring flakes swirl together.
     */
    const sampleCurl = (x: number, y: number, t: number) => {
      const p1 = x * 0.0061 + t * 0.31;
      const p2 = y * 0.0073 - t * 0.27;
      const s1 = Math.sin(p1);
      const c1 = Math.cos(p1);
      const s2 = Math.sin(p2);
      const c2 = Math.cos(p2);

      let vx = -3100 * 0.0073 * s1 * s2;
      let vy = -3100 * 0.0061 * c1 * c2;

      const p3 = (x + y * 1.15) * 0.0128 + t * 0.47;
      const c3 = Math.cos(p3);
      vx += 520 * 0.0128 * c3;
      vy -= 520 * 0.0128 * 1.15 * c3;

      const p4 = x * 0.021 - y * 0.017 + t * 0.9;
      const c4 = Math.cos(p4);
      vx += 150 * 0.017 * c4;
      vy += 150 * 0.021 * c4;

      curlSample.x = vx;
      curlSample.y = vy;
    };

    const pickColorIndex = () => {
      const roll = Math.random();
      let acc = 0;
      for (let i = 0; i < PALETTE_WEIGHTS.length; i++) {
        acc += PALETTE_WEIGHTS[i];
        if (roll <= acc) return i;
      }
      return 0;
    };

    /**
     * Returns a free trail slot, or — when saturated — the least visible flake
     * so recycling never produces a noticeable pop.
     */
    const acquireTrail = (): Particle => {
      for (let i = 0; i < MAX_TRAIL; i++) {
        const candidate = trail[(ringIndex + i) % MAX_TRAIL];
        if (!candidate.active) {
          ringIndex = (ringIndex + i + 1) % MAX_TRAIL;
          return candidate;
        }
      }
      let weakest = trail[0];
      let weakestVisibility = Infinity;
      for (let i = 0; i < MAX_TRAIL; i++) {
        const p = trail[i];
        const remaining = Math.max(0, 1 - p.age / p.life);
        const fade =
          smoothstep(Math.min(1, p.age / 0.2)) * smoothstep(Math.min(1, remaining / 0.45));
        const visibility = p.opacity * fade * (0.45 + p.size * 0.2);
        if (visibility < weakestVisibility) {
          weakestVisibility = visibility;
          weakest = p;
        }
      }
      return weakest;
    };

    const spawnTrail = (x: number, y: number, pTone: Tone, boost: number) => {
      const p = acquireTrail();
      const dark = pTone === "dark";
      const speed = Math.hypot(pointer.vx, pointer.vy);
      const speedFactor = Math.min(speed / 1300, 1);

      const roll = Math.random();
      let type: number;
      let size: number;
      let depth: number;
      let opacity: number;
      let life: number;
      let terminal: number;
      let response: number;
      let coupling: number;
      let air: number;
      let swayAmp: number;
      let rotationSpeed = 0;
      let variant = 0;

      if (roll < 0.28) {
        // Soft icy mist — wide, translucent, strongly coupled to the flow.
        type = DUST;
        depth = 0.75 + Math.random() * 0.55;
        size = (0.85 + Math.random() * 1.0) * depth;
        opacity = 0.14 + Math.random() * 0.16;
        life = 1.2 + Math.random() * 1.4;
        terminal = 12 + Math.random() * 14;
        response = 6.5 + depth * 2.2;
        coupling = 1.0 + Math.random() * 0.3;
        air = 0.9 + Math.random() * 0.4;
        swayAmp = 10 + Math.random() * 20;
      } else if (roll < 0.76) {
        // Round snowflakes: many tiny, some medium, occasional large.
        type = ROUND;
        depth = 0.72 + Math.random() * 0.6;
        const small = Math.random() < 0.52;
        const base = small
          ? 1.55 + Math.pow(Math.random(), 1.4) * 1.35
          : 2.65 + Math.pow(Math.random(), 1.6) * 2.0 + (Math.random() < 0.06 ? 0.7 : 0);
        size = base * (0.72 + depth * 0.42);
        opacity = (0.46 + Math.random() * 0.38) * (0.74 + depth * 0.24) - (dark ? 0.03 : 0);
        life = 1.7 + Math.random() * 1.55;
        terminal = 22 + depth * 26 + Math.random() * 16;
        response = 3.2 + depth * 2.2;
        coupling = 0.68 + depth * 0.35;
        air = 0.55 + depth * 0.35;
        swayAmp = 7 + depth * 10 + Math.random() * 6;
      } else {
        // Delicate six-arm snow crystals.
        type = CRYSTAL;
        depth = 0.82 + Math.random() * 0.44;
        let base = 2.7 + Math.pow(Math.random(), 1.5) * 1.7;
        if (Math.random() < 0.14) base += 0.9; // occasional larger crystal
        size = base * (0.82 + depth * 0.34);
        opacity = (0.54 + Math.random() * 0.32) * (0.78 + depth * 0.2) - (dark ? 0.03 : 0);
        life = 2.0 + Math.random() * 1.7;
        terminal = 20 + depth * 24 + Math.random() * 12;
        response = 3.0 + depth * 1.9;
        coupling = 0.66 + depth * 0.32;
        air = 0.5 + depth * 0.3;
        swayAmp = 5 + Math.random() * 9;
        rotationSpeed = (Math.random() < 0.5 ? -1 : 1) * (0.35 + Math.random() * 1.15);
        variant = Math.random() < 0.5 ? 0 : 1;
      }

      // Spread naturally in all directions around the emission point, biased
      // perpendicular to travel so fast movement sweeps a wider plume.
      const angle = Math.random() * TAU;
      const spreadRadius = (2 + Math.random() * 7.5) * (1 + speedFactor * 1.35) * boost;
      const pvx = Math.max(-1400, Math.min(1400, pointer.vx));
      const pvy = Math.max(-1400, Math.min(1400, pointer.vy));
      const pointerSpeed = Math.hypot(pvx, pvy);
      const unitX = pointerSpeed > 4 ? pvx / pointerSpeed : 0;
      const unitY = pointerSpeed > 4 ? pvy / pointerSpeed : 0;
      const perp = (Math.random() - 0.5) * 2 * (6 + speedFactor * 46) * boost;
      const perpVel = (Math.random() - 0.5) * 2 * (20 + speedFactor * 105) * boost;
      const alongJitter = (Math.random() - 0.5) * (4 + speedFactor * 14);
      const scatter = (28 + Math.random() * 66) * boost * (type === DUST ? 0.8 : 1);

      p.active = true;
      p.kind = "trail";
      p.type = type;
      p.x = x + Math.cos(angle) * spreadRadius - unitY * perp + unitX * alongJitter;
      p.y = y + Math.sin(angle) * spreadRadius + unitX * perp + unitY * alongJitter;
      p.vx =
        pvx * (0.1 + Math.random() * 0.26) +
        Math.cos(angle) * scatter -
        unitY * perpVel +
        (Math.random() - 0.5) * 20;
      p.vy =
        pvy * (0.08 + Math.random() * 0.22) +
        Math.sin(angle) * scatter * 0.8 +
        unitX * perpVel +
        (Math.random() - 0.5) * 18 -
        8;
      p.size = size;
      p.opacity = Math.max(0.1, opacity);
      p.age = 0;
      p.life = life;
      p.depth = depth;
      p.response = response;
      p.coupling = coupling;
      p.air = air;
      p.terminal = terminal;
      p.swayAmp = swayAmp;
      p.swayFreq = 1.1 + Math.random() * 2.2;
      p.swayPhase = Math.random() * TAU;
      p.rotation = Math.random() * TAU;
      p.rotationSpeed = rotationSpeed;
      p.tone = pTone;
      p.colorIndex = pickColorIndex();
      p.variant = variant;
    };

    const initAmbientParticle = (p: Particle, initial: boolean) => {
      const roll = Math.random();
      let type: number;
      if (roll < 0.3) type = DUST;
      else if (roll < 0.78) type = ROUND;
      else type = CRYSTAL;

      const depth = 0.6 + Math.random() * 0.75;
      let size: number;
      let opacity: number;
      let terminal: number;
      let swayAmp: number;
      let rotationSpeed = 0;
      let variant = 0;

      if (type === DUST) {
        size = (0.8 + Math.random() * 0.9) * depth;
        opacity = 0.1 + Math.random() * 0.12;
        terminal = 10 + Math.random() * 12;
        swayAmp = 10 + Math.random() * 16;
      } else if (type === ROUND) {
        const base =
          Math.random() < 0.62
            ? 1.5 + Math.pow(Math.random(), 1.4) * 1.2
            : 2.5 + Math.pow(Math.random(), 1.6) * 1.7;
        size = base * (0.72 + depth * 0.42);
        opacity = (0.24 + Math.random() * 0.26) * (0.7 + depth * 0.3);
        terminal = 16 + depth * 22 + Math.random() * 12;
        swayAmp = 7 + Math.random() * 10;
      } else {
        let base = 2.6 + Math.pow(Math.random(), 1.5) * 1.5;
        if (Math.random() < 0.12) base += 0.8;
        size = base * (0.8 + depth * 0.36);
        opacity = (0.28 + Math.random() * 0.22) * (0.76 + depth * 0.24);
        terminal = 14 + depth * 20 + Math.random() * 10;
        swayAmp = 5 + Math.random() * 8;
        rotationSpeed = (Math.random() < 0.5 ? -1 : 1) * (0.3 + Math.random() * 0.95);
        variant = Math.random() < 0.5 ? 0 : 1;
      }

      p.active = true;
      p.kind = "ambient";
      p.type = type;
      p.x = Math.random() * width;
      p.y = initial ? Math.random() * height : -24 - Math.random() * 60;
      p.vx = (Math.random() - 0.5) * 12;
      p.vy = terminal * (0.5 + Math.random() * 0.5);
      p.size = Math.max(0.55, size);
      p.opacity = opacity;
      p.age = Math.random() * 10;
      p.life = 1e9;
      p.depth = depth;
      p.response = 3.1 + depth * 2.4;
      p.coupling = 0.85 + depth * 0.35;
      p.air = 0.8 + depth * 0.45;
      p.terminal = terminal;
      p.swayAmp = swayAmp;
      p.swayFreq = 0.9 + Math.random() * 1.8;
      p.swayPhase = Math.random() * TAU;
      p.rotation = Math.random() * TAU;
      p.rotationSpeed = rotationSpeed;
      p.tone = "light";
      p.colorIndex = pickColorIndex();
      p.variant = variant;
    };

    const updateParticle = (p: Particle, dt: number, windX: number) => {
      if (!p.active) return;

      if (p.kind === "trail") {
        p.age += dt;
        if (p.age >= p.life) {
          p.active = false;
          return;
        }
      } else {
        p.age += dt;
      }

      sampleField(p.x, p.y);
      sampleCurl(p.x, p.y, elapsed);

      const swayPhase = elapsed * p.swayFreq + p.swayPhase;
      const swayX = Math.cos(swayPhase) * p.swayAmp;
      const swayY = Math.sin(swayPhase * 0.7) * p.swayAmp * 0.3;

      const targetVx = flowSample.x * p.coupling + curlSample.x * p.air + windX * p.air + swayX;
      const targetVy = flowSample.y * p.coupling + curlSample.y * p.air + p.terminal + swayY;

      const blend = 1 - Math.exp(-p.response * dt);
      p.vx += (targetVx - p.vx) * blend;
      p.vy += (targetVy - p.vy) * blend;

      p.x += p.vx * dt;
      p.y += p.vy * dt;

      if (p.rotationSpeed !== 0) p.rotation += p.rotationSpeed * dt;

      if (p.kind === "ambient") {
        let wrapped = false;
        if (p.y > height + 32) {
          wrapped = true;
        } else if (p.x < -36) {
          p.x = width + 36;
        } else if (p.x > width + 36) {
          p.x = -36;
        }
        if (wrapped) initAmbientParticle(p, false);
      } else if (p.y > height + 40 || p.x < -60 || p.x > width + 60) {
        p.active = false;
      }
    };

    const update = (dt: number, now: number) => {
      elapsed += dt;

      // Peek at the segment covered by the pointer since the last frame.
      const dx = pointer.x - pointer.lastX;
      const dy = pointer.y - pointer.lastY;
      const dist = Math.hypot(dx, dy);
      const startX = pointer.lastX;
      const startY = pointer.lastY;
      pointer.lastX = pointer.x;
      pointer.lastY = pointer.y;

      advectField(dt);

      // Slow, out-of-phase global breeze.
      const windX =
        Math.sin(elapsed * 0.37) * 10 + Math.sin(elapsed * 0.93 + 1.2) * 5;

      if (pointer.inside && dist > 0.05 && dt > 0) {
        const speed = dist / dt;
        const maxV = 1600;
        const instVx = Math.max(-maxV, Math.min(maxV, dx / dt));
        const instVy = Math.max(-maxV, Math.min(maxV, dy / dt));
        const blend = 1 - Math.exp(-14 * dt);
        pointer.vx += (instVx - pointer.vx) * blend;
        pointer.vy += (instVy - pointer.vy) * blend;
        pointer.lastMove = now;

        if (now - lastToneCheck > 120) {
          lastToneCheck = now;
          tone = isDarkBackgroundAt(pointer.x, pointer.y, now) ? "dark" : "light";
        }

        // Stir the snow: directional push + vortex pair along the path.
        injectWake(startX, startY, pointer.x, pointer.y, dx, dy, speed, dt);

        // Turn detection → gentle scatter puff + extra burst of flakes.
        let burst = 0;
        const ux = dx / dist;
        const uy = dy / dist;
        if (hasDir && speed > 70 && now - lastBurst > 110) {
          const alignment = ux * dirX + uy * dirY;
          if (alignment < 0.45) {
            burst = 3 + Math.min(5, Math.floor(speed / 380));
            lastBurst = now;
          }
        }
        if (!hasDir) {
          dirX = ux;
          dirY = uy;
          hasDir = true;
        } else {
          dirX += (ux - dirX) * 0.35;
          dirY += (uy - dirY) * 0.35;
          const dirLen = Math.hypot(dirX, dirY) || 1;
          dirX /= dirLen;
          dirY /= dirLen;
        }

        // Distance-based emission → faster cursor = richer, wider plume.
        const speedFactor = Math.min(speed / 1300, 1);
        carry += dist * (0.1 + speedFactor * 0.085) + (speed > 80 ? 0.12 : 0);
        let toSpawn = Math.min(MAX_PER_FRAME, Math.floor(carry));
        carry = Math.min(carry - toSpawn, 1.7);
        if (burst > 0) toSpawn = Math.min(MAX_PER_FRAME + 4, toSpawn + burst);

        // Interpolate spawn points along the pointer path for a continuous ribbon.
        const boost = burst > 0 ? 1.45 : 1;
        for (let i = 0; i < toSpawn; i++) {
          const t = (i + Math.random()) / toSpawn;
          spawnTrail(startX + dx * t, startY + dy * t, tone, boost);
        }
        idleCarry = 0;
      } else {
        const decay = Math.exp(-10 * dt);
        pointer.vx *= decay;
        pointer.vy *= decay;
        carry = 0;

        dirX *= decay;
        dirY *= decay;
        if (Math.hypot(dirX, dirY) < 0.35) hasDir = false;

        // Slow, sparse drift around a resting cursor/finger; the wake keeps moving.
        if (pointer.inside && now - pointer.lastMove > 140) {
          idleCarry += dt;
          if (idleCarry >= 0.13) {
            idleCarry = 0;
            if (now - lastToneCheck > 120) {
              lastToneCheck = now;
              tone = isDarkBackgroundAt(pointer.x, pointer.y, now) ? "dark" : "light";
            }
            spawnTrail(pointer.x, pointer.y, tone, 0.72);
            addDyeBlob(pointer.x, pointer.y, 16, 0.05);
          }
        } else {
          idleCarry = 0;
        }
      }

      for (let i = 0; i < MAX_TRAIL; i++) updateParticle(trail[i], dt, windX);
      for (let i = 0; i < ambientCount; i++) updateParticle(ambient[i], dt, windX);

      // Refresh ambient flake tone on a round-robin so they stay legible when
      // drifting between light and dark sections (2 hit-tests per frame).
      for (let n = 0; n < 2; n++) {
        const idx = (ambientToneCursor + n) % ambientCount;
        const p = ambient[idx];
        if (p.active && p.x >= 0 && p.x <= width && p.y >= 0 && p.y <= height) {
          p.tone = isDarkBackgroundAt(p.x, p.y, now) ? "dark" : "light";
        }
      }
      ambientToneCursor = (ambientToneCursor + 2) % ambientCount;
    };

    const drawOne = (p: Particle, alpha: number) => {
      ctx.globalAlpha = alpha;
      if (p.type === DUST) {
        const side = p.size * 5.2;
        ctx.drawImage(sprites[p.tone].round[p.colorIndex], p.x - side / 2, p.y - side / 2, side, side);
      } else if (p.type === ROUND) {
        const side = p.size * 3.1;
        ctx.drawImage(sprites[p.tone].round[p.colorIndex], p.x - side / 2, p.y - side / 2, side, side);
      } else {
        const side = p.size * 3.2;
        const sprite = sprites[p.tone].crystal[p.colorIndex][p.variant];
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.drawImage(sprite, -side / 2, -side / 2, side, side);
        ctx.restore();
      }
    };

    const drawPool = (pool: Particle[], dustPass: boolean) => {
      for (let i = 0; i < pool.length; i++) {
        const p = pool[i];
        if (!p.active) continue;
        if ((p.type === DUST) !== dustPass) continue;

        let env = 1;
        if (p.kind === "trail") {
          const remaining = Math.max(0, 1 - p.age / p.life);
          env =
            smoothstep(Math.min(1, p.age / 0.2)) * smoothstep(Math.min(1, remaining / 0.45));
        }
        const alpha = p.opacity * env;
        if (alpha < 0.008) continue;
        drawOne(p, alpha);
      }
    };

    /** Renders the advected mist field as a soft, upscaled dye layer. */
    const renderDye = () => {
      if (!dyeCtx || !dyeImage || !dyeCanvas) return;
      const data = dyeImage.data;
      let minI = cols;
      let minJ = rows;
      let maxI = -1;
      let maxJ = -1;

      for (let j = 0; j < rows; j++) {
        const row = j * cols;
        for (let i = 0; i < cols; i++) {
          const idx = row + i;
          let d = dye[idx];
          const o = idx * 4;
          if (d <= 0.004) {
            data[o + 3] = 0;
            continue;
          }
          if (d > 1) d = 1;
          const shade = d * d * (3 - 2 * d);
          // Blend mist-from → mist-to with density; alpha stays low and soft.
          data[o] = mist.from[0] + (mist.to[0] - mist.from[0]) * shade;
          data[o + 1] = mist.from[1] + (mist.to[1] - mist.from[1]) * shade;
          data[o + 2] = mist.from[2] + (mist.to[2] - mist.from[2]) * shade;
          data[o + 3] = Math.pow(d, 0.8) * mist.maxAlpha;
          if (i < minI) minI = i;
          if (i > maxI) maxI = i;
          if (j < minJ) minJ = j;
          if (j > maxJ) maxJ = j;
        }
      }

      dyeCtx.putImageData(dyeImage, 0, 0);
      if (maxI < 0) return;

      // Blit only the dirty sub-rectangle of the mist field.
      const sw = maxI - minI + 1;
      const sh = maxJ - minJ + 1;
      ctx.globalAlpha = 1;
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(
        dyeCanvas,
        minI,
        minJ,
        sw,
        sh,
        minI * CELL,
        minJ * CELL,
        sw * CELL,
        sh * CELL,
      );
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      // Advected mist behind the flakes ties the trail into a fluid stream.
      renderDye();
      drawPool(ambient, true);
      drawPool(trail, true);
      drawPool(ambient, false);
      drawPool(trail, false);
      ctx.globalAlpha = 1;
    };

    const frame = (now: number) => {
      if (!running) return;
      rafId = requestAnimationFrame(frame);

      const dt = Math.min(Math.max((now - lastTime) / 1000, 0), 0.05);
      lastTime = now;

      update(dt, now);
      render();
    };

    const resetState = () => {
      for (let i = 0; i < MAX_TRAIL; i++) trail[i].active = false;
      // Coarse pointers (phones/tablets) run a lighter ambient snowfall.
      ambientCount = coarseQuery.matches ? 30 : MAX_AMBIENT;
      for (let i = 0; i < MAX_AMBIENT; i++) ambient[i].active = false;
      for (let i = 0; i < ambientCount; i++) initAmbientParticle(ambient[i], true);
      fieldX.fill(0);
      fieldY.fill(0);
      dye.fill(0);
      tmpDye.fill(0);
      ringIndex = 0;
      carry = 0;
      idleCarry = 0;
      elapsed = 0;
      hasDir = false;
      dirX = 0;
      dirY = 0;
      ambientToneCursor = 0;
      pointer.inside = false;
      pointer.vx = 0;
      pointer.vy = 0;
      activePenId = null;
      activeFingerId = null;
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, width, height);
    };

    const canRun = () => !motionQuery.matches;

    const start = () => {
      if (running || !canRun()) return;
      resize();
      resetState();
      running = true;
      lastTime = performance.now();
      rafId = requestAnimationFrame(frame);
    };

    const stop = () => {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
      resetState();
    };

    /** A small radial puff + mist when a finger/pen first lands. */
    const puffAt = (x: number, y: number) => {
      if (!running) return;
      tone = isDarkBackgroundAt(x, y, performance.now()) ? "dark" : "light";
      lastToneCheck = performance.now();
      for (let i = 0; i < 5; i++) spawnTrail(x, y, tone, 0.9);
      addDyeBlob(x, y, 18, 0.1);
    };

    const engage = (x: number, y: number, puff: boolean) => {
      const wasInside = pointer.inside;
      pointer.inside = true;
      pointer.x = pointer.lastX = x;
      pointer.y = pointer.lastY = y;
      pointer.vx = 0;
      pointer.vy = 0;
      pointer.lastMove = performance.now();
      lastToneCheck = 0;
      hasDir = false;
      lastBurst = 0;
      if (puff || !wasInside) puffAt(x, y);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "mouse") {
        // Hovering mouse drives the trail directly.
        if (!pointer.inside) {
          pointer.inside = true;
          pointer.x = pointer.lastX = event.clientX;
          pointer.y = pointer.lastY = event.clientY;
          pointer.vx = 0;
          pointer.vy = 0;
          pointer.lastMove = performance.now();
          lastToneCheck = 0;
          hasDir = false;
          return;
        }
        pointer.x = event.clientX;
        pointer.y = event.clientY;
        return;
      }
      // Pen only stirs while touching the screen (never on hover).
      if (event.pointerType === "pen" && activePenId === event.pointerId) {
        pointer.x = event.clientX;
        pointer.y = event.clientY;
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "pen" || activePenId !== null) return;
      activePenId = event.pointerId;
      engage(event.clientX, event.clientY, true);
    };

    const releasePen = (event: PointerEvent) => {
      if (event.pointerType !== "pen" || event.pointerId !== activePenId) return;
      activePenId = null;
      onPointerExit();
    };

    // Touch is handled through passive touch events rather than pointer events
    // so the trail keeps following the finger even after the browser takes over
    // the gesture for native scrolling (pointer events get canceled on scroll).
    const findTouch = (list: TouchList, id: number): Touch | null => {
      for (let i = 0; i < list.length; i++) {
        if (list[i].identifier === id) return list[i];
      }
      return null;
    };

    const onTouchStart = (event: TouchEvent) => {
      if (activeFingerId !== null) return; // primary finger only
      const t = event.changedTouches[0];
      if (!t) return;
      activeFingerId = t.identifier;
      engage(t.clientX, t.clientY, true);
    };

    const onTouchMove = (event: TouchEvent) => {
      if (activeFingerId === null) return;
      const t = findTouch(event.touches, activeFingerId);
      if (!t) return;
      pointer.x = t.clientX;
      pointer.y = t.clientY;
    };

    const onTouchEnd = (event: TouchEvent) => {
      if (activeFingerId === null) return;
      if (!findTouch(event.changedTouches, activeFingerId)) return;
      activeFingerId = null;
      onPointerExit();
    };

    const onPointerExit = () => {
      pointer.inside = false;
      pointer.vx = 0;
      pointer.vy = 0;
      hasDir = false;
    };

    const onMouseOut = (event: MouseEvent) => {
      if (!event.relatedTarget && activePenId === null) onPointerExit();
    };

    const onBlur = () => {
      activePenId = null;
      activeFingerId = null;
      onPointerExit();
    };

    const onResize = () => {
      const prevW = width;
      const prevH = height;
      resize();
      // Keep ambient flakes roughly proportional after viewport changes.
      if (prevW > 0 && prevH > 0) {
        const sx = width / prevW;
        const sy = height / prevH;
        for (let i = 0; i < MAX_AMBIENT; i++) {
          const p = ambient[i];
          if (p.active) {
            p.x *= sx;
            p.y *= sy;
          }
        }
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };

    const onPreferenceChange = () => {
      if (canRun()) start();
      else stop();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", releasePen, { passive: true });
    window.addEventListener("pointercancel", releasePen, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    window.addEventListener("mouseout", onMouseOut, { passive: true });
    window.addEventListener("blur", onBlur);
    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    motionQuery.addEventListener("change", onPreferenceChange);
    coarseQuery.addEventListener("change", onPreferenceChange);

    if (!document.hidden) start();

    return () => {
      running = false;
      themeObserver.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", releasePen);
      window.removeEventListener("pointercancel", releasePen);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      window.removeEventListener("mouseout", onMouseOut);
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionQuery.removeEventListener("change", onPreferenceChange);
      coarseQuery.removeEventListener("change", onPreferenceChange);
      ctx.clearRect(0, 0, width, height);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] h-full w-full select-none"
    />
  );
}
