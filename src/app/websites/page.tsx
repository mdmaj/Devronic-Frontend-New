import type { Metadata } from "next";
import ServiceDetail from "@/components/services/ServiceDetail";
import { getService } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";

const service = getService("websites");
export const metadata: Metadata = pageMetadata({
  title: service?.title,
  description: service?.description ?? "",
  path: "/websites",
});

export default function Page() {
  return <ServiceDetail slug="websites" />;
}
