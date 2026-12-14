import { DifferenceBand } from "@/components/difference-band";
import { Hero } from "@/components/hero";
import { IndustryDirectory } from "@/components/industry-directory";
import { ServiceList } from "@/components/service-list";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function HomePage() {
  return (
    <>
      <div id="top">
        <SiteHeader />
        <main id="main">
          <Hero />
          <DifferenceBand />
          <ServiceList />
          <IndustryDirectory />
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
