import type { Metadata } from "next";
import ServiceDetail from "@/components/services/ServiceDetail";
import { getService } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";

const service = getService("ai-video");
export const metadata: Metadata = pageMetadata({
  title: service?.title,
  description: service?.description ?? "",
  path: "/ai-video",
});

export default function Page() {
  return <ServiceDetail slug="ai-video" />;
}
