import type { IndustryCaseStudy } from "@/types";
import { edtechCaseStudy } from "./edtech";
import { healthcareCaseStudy } from "./healthcare";
import { ecommerceCaseStudy } from "./ecommerce";
import { startupsCaseStudy } from "./startups";

/** Registry for /industries/[slug]. Order matches the home Industries section. */
export const caseStudies: IndustryCaseStudy[] = [
  edtechCaseStudy,
  healthcareCaseStudy,
  ecommerceCaseStudy,
  startupsCaseStudy,
];

export const caseStudySlugs = caseStudies.map((study) => study.slug);

export function getCaseStudy(slug: string): IndustryCaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}
