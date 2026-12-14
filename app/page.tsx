import { CandidateApplication } from "@/components/candidate-application";
import { EmployerEnquiry } from "@/components/employer-enquiry";
import { Hero } from "@/components/hero";
import { ServiceList } from "@/components/service-list";
import { SiteShell } from "@/components/site-shell";

export default function HomePage() {
  return (
    <SiteShell>
      <Hero />
      <ServiceList />
      <EmployerEnquiry />
      <CandidateApplication />
    </SiteShell>
  );
}
