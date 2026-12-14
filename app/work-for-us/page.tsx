import type { Metadata } from "next";
import { CandidateApplication } from "@/components/candidate-application";
import { PageHero } from "@/components/page-hero";
import { SiteShell } from "@/components/site-shell";
import { heroes } from "@/lib/heroes";

const title = "Work for Us | Stalwyn Workforce";
const description =
  "Apply to work with Stalwyn Workforce. Tell us where you can travel, the work you want and when you can start.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/work-for-us" },
  openGraph: { title, description, url: "/work-for-us", locale: "en_GB", type: "website" },
};

export default function WorkForUsPage() {
  return (
    <SiteShell>
      <PageHero
        kicker="Work for us"
        title="Work for us"
        summary="Tell us the work you want, where you can travel and when you can start. We use this to see which live briefs fit."
        image={heroes.tempToPerm}
        primary={{ href: "#jobseekers", label: "Apply for work" }}
        secondary={{ href: "/employers", label: "I need staff" }}
      />
      <CandidateApplication />
    </SiteShell>
  );
}
