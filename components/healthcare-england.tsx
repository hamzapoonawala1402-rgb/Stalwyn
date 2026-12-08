import Link from "next/link";
import { healthcareEngland } from "@/lib/healthcare-england";

export function HealthcareEngland() {
  return (
    <section className="wrap sectors" id="healthcare" aria-labelledby="healthcare-title">
      <h2 id="healthcare-title">Healthcare recruitment in England</h2>
      <p className="lede">
        Non-clinical recruitment for hospitals in England: porters, domestic teams, ward hosts and medical
        receptionists. Registered nurses and healthcare assistants are in the clinical care section.
      </p>
      <ul className="term-list">
        {healthcareEngland.roles.map((role) => (
          <li key={role.title}>
            <h3>{role.title}</h3>
            <p>{role.detail}</p>
          </li>
        ))}
      </ul>
      <p className="actions">
        <Link className="button" href={healthcareEngland.path}>
          Healthcare recruitment in England
        </Link>
      </p>
    </section>
  );
}
