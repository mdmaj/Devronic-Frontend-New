import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyHero from "@/components/industries/CaseStudyHero";
import IndustryOverview from "@/components/industries/IndustryOverview";
import IndustryChallenges from "@/components/industries/IndustryChallenges";
import IndustrySolutions from "@/components/industries/IndustrySolutions";
import IndustryCapabilities from "@/components/industries/IndustryCapabilities";
import IndustryTechStack from "@/components/industries/IndustryTechStack";
import IndustryApproach from "@/components/industries/IndustryApproach";
import IndustryEvidence from "@/components/industries/IndustryEvidence";
import IndustryRelatedServices from "@/components/industries/IndustryRelatedServices";
import ContactCta from "@/components/home/ContactCta";
import { caseStudySlugs, getCaseStudy } from "@/data/case-studies";
import { pageMetadata, SITE_URL } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return pageMetadata({
    title: study.metaTitle,
    description: study.metaDescription,
    path: `/industries/${study.slug}`,
  });
}

export default async function IndustryCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Industries",
        item: `${SITE_URL}/#industries`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: study.name,
        item: `${SITE_URL}/industries/${study.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <CaseStudyHero study={study} />
      <IndustryOverview study={study} />
      <IndustryChallenges study={study} />
      <IndustrySolutions study={study} />
      <IndustryCapabilities study={study} />
      {study.techStack && <IndustryTechStack study={study} />}
      <IndustryApproach study={study} />
      <IndustryEvidence study={study} />
      <IndustryRelatedServices study={study} />
      <ContactCta />
    </>
  );
}
