import Link from "next/link";
import { clinicalCareEngland } from "@/lib/clinical-care-england";

export function ClinicalCareEngland() {
  return (
    <section className="wrap sectors" id="clinical-care" aria-labelledby="clinical-title">
      <h2 id="clinical-title">Clinical care in England</h2>
      <p className="lede">
        Registered nurses and healthcare assistants for hospitals in England, including personal care where the
        brief describes it. This is separate from portering, domestic work and reception.
      </p>
      <ul className="term-list">
        {clinicalCareEngland.roles.map((role) => (
          <li key={role.title}>
            <h3>{role.title}</h3>
            <p>{role.detail}</p>
          </li>
        ))}
      </ul>
      <p className="actions">
        <Link className="button" href={clinicalCareEngland.path}>
          Clinical care recruitment in England
        </Link>
      </p>
    </section>
  );
}
