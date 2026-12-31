import type { Metadata } from "next";
import ServiceDetail from "@/components/services/ServiceDetail";
import { getService } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";

const service = getService("digital-marketing-seo");
export const metadata: Metadata = pageMetadata({
  title: service?.title,
  description: service?.description ?? "",
  path: "/digital-marketing-seo",
});

export default function Page() {
  return <ServiceDetail slug="digital-marketing-seo" />;
}
