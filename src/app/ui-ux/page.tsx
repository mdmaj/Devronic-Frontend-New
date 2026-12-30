import type { Metadata } from "next";
import ServiceDetail from "@/components/services/ServiceDetail";
import { getService } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";

const service = getService("ui-ux");
export const metadata: Metadata = pageMetadata({
  title: service?.title,
  description: service?.description ?? "",
  path: "/ui-ux",
});

export default function Page() {
  return <ServiceDetail slug="ui-ux" />;
}
