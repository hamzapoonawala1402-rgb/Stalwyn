import Link from "next/link";
import { DraftForm } from "@/components/draft-form";
import { candidateApplication } from "@/lib/content";

export function CandidateApplication() {
  return (
    <section className="wrap split jobs" id={candidateApplication.id}>
      <div>
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-current="page">Job seekers</span>
        </nav>
        <h1>{candidateApplication.title}</h1>
        <p>{candidateApplication.intro}</p>
      </div>
      <DraftForm form={candidateApplication.form} />
    </section>
  );
}
