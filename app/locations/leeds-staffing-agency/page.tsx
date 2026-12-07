import { notFound } from "next/navigation";
import { InfoPageView } from "@/components/info-page";
import { pageBySlug, pageMetadata } from "@/lib/pages";

const page = pageBySlug("location", "leeds-staffing-agency");

export const metadata = page ? pageMetadata(page) : {};

export default function LeedsLocationPage() {
  if (!page) notFound();
  return <InfoPageView page={page} />;
}
