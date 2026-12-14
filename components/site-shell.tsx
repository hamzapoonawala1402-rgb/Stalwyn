import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div id="top">
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </div>
    </>
  );
}
