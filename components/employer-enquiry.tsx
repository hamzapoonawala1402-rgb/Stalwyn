import Link from "next/link";
import { DraftForm } from "@/components/draft-form";
import { EditorialPhoto } from "@/components/editorial-photo";
import { employerEnquiry } from "@/lib/content";
import { photos } from "@/lib/imagery";

export function EmployerEnquiry({ initialValues }: { initialValues?: Record<string, string> }) {
  return (
    <section className="employ" id={employerEnquiry.id}>
      <div className="wrap split enquiry-layout">
        <div className="enquiry-copy">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-current="page">Request staff</span>
          </nav>
          <h1>{employerEnquiry.title}</h1>
          <p>{employerEnquiry.intro}</p>
          <p>{employerEnquiry.support}</p>
          <EditorialPhoto
            photo={photos.office}
            frame="intro"
            sizes="(max-width: 820px) calc(100vw - 48px), 480px"
          />
        </div>
        <DraftForm form={employerEnquiry.form} initialValues={initialValues} />
      </div>
    </section>
  );
}
