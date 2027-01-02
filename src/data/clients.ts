import type { ClientLogo } from "@/types";

/**
 * Genuine, client-approved logos live here.
 *
 * Intentionally empty: no client logo artwork has been supplied or verified
 * for publication on this site, and none may be invented or taken without
 * permission. While this list is empty the Clients Served section renders
 * clearly marked placeholder tiles instead.
 *
 * When approved assets are available:
 * - Place SVG, PNG or WebP files in `public/images/clients/`.
 * - Set `width` and `height` to the artwork's intrinsic dimensions (the SVG
 *   viewBox or the PNG/WebP pixel size) so its aspect ratio is preserved.
 * - Add `darkSrc` with a reversed/light-on-dark variant when the primary mark
 *   is not legible on a dark tile. Without `darkSrc`, the logo sits on a white
 *   plate in both themes to keep its original colours intact.
 * - Set `href` only to a verified public website or case study, and only when
 *   the client has approved the link.
 */
export const clientLogos: ClientLogo[] = [];
