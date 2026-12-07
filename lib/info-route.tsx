import { notFound } from "next/navigation";
import { InfoPageView } from "@/components/info-page";
import { pageBySlug, pageMetadata, pagesByKind, type PageKind } from "@/lib/pages";

type Props = { params: Promise<{ slug: string }> };

export function infoRoute(kind: PageKind) {
  return {
    generateStaticParams() {
      return pagesByKind(kind).map((page) => ({ slug: page.slug }));
    },
    async generateMetadata({ params }: Props) {
      const { slug } = await params;
      const page = pageBySlug(kind, slug);
      if (!page) return {};
      return pageMetadata(page);
    },
    async Page({ params }: Props) {
      const { slug } = await params;
      const page = pageBySlug(kind, slug);
      if (!page) notFound();
      return <InfoPageView page={page} />;
    },
  };
}
