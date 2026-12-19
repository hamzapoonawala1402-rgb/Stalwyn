import type { Metadata } from "next";
import { CandidateApplication } from "@/components/candidate-application";
import { PageHero } from "@/components/page-hero";
import { SiteShell } from "@/components/site-shell";
import { heroes } from "@/lib/heroes";

const title = "Job Seekers | Stalwyn Workforce";
const description =
  "Apply for work with Stalwyn Workforce. Tell us where you can travel, the work you want and when you can start, and attach your resume.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/job-seekers" },
  openGraph: { title, description, url: "/job-seekers", locale: "en_GB", type: "website" },
};

export default function JobSeekersPage() {
  return (
    <SiteShell>
      <PageHero
        kicker="Job seekers"
        title="Job seekers"
        summary="Tell us the work you want, where you can travel and when you can start, and attach your resume. We use this to see which live briefs fit. There is no public list of vacancies."
        image={heroes.tempToPerm}
        imageNote="Illustrative photograph. It does not show a Stalwyn client or a current vacancy."
        primary={{ href: "#jobseekers", label: "Apply for work" }}
        secondary={{ href: "/request-staff", label: "I need staff" }}
      />
      <CandidateApplication />
    </SiteShell>
  );
}
