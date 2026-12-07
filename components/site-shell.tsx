import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div id="top">
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </div>
    </>
  );
}
