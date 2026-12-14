import Link from "next/link";
import { services } from "@/lib/services";

export function ServiceList() {
  return (
    <section className="wrap sectors services" id="services" aria-labelledby="services-title">
      <h2 id="services-title">Staffing solutions</h2>
      <ul className="term-list">
        {services.map((service) => (
          <li key={service.slug}>
            <h3>
              <Link href={service.path}>{service.navLabel}</Link>
            </h3>
            <p>{service.cardSummary}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
