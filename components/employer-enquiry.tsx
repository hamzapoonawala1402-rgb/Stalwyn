import { DraftForm } from "@/components/draft-form";
import { employerEnquiry } from "@/lib/content";

export function EmployerEnquiry({
  defaults,
  heading = employerEnquiry.title,
}: {
  defaults?: Record<string, string>;
  heading?: string;
}) {
  return (
    <section className="employ">
      <div className="wrap split" id={employerEnquiry.id}>
        <div>
          <h2>{heading}</h2>
          <p>{employerEnquiry.intro}</p>
        </div>
        <DraftForm
          key={`${defaults?.["Staffing solution"] ?? ""}-${defaults?.Industry ?? ""}-${defaults?.["Source page"] ?? ""}`}
          form={employerEnquiry.form}
          defaults={defaults}
        />
      </div>
    </section>
  );
}
