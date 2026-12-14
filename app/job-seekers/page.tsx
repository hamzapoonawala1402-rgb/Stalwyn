import type { Metadata } from "next";
import { CandidateApplication } from "@/components/candidate-application";
import { SiteShell } from "@/components/site-shell";

const title = "Job Seekers | Stalwyn Workforce";
const description =
  "Apply for work with Stalwyn Workforce. Tell us the roles you want, where you can travel and when you can start.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/job-seekers" },
  openGraph: { title, description, url: "/job-seekers", locale: "en_GB", type: "website" },
};

export default function JobSeekersPage() {
  return (
    <SiteShell>
      <CandidateApplication />
    </SiteShell>
  );
}
