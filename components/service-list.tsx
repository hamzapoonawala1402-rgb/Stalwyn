import Link from "next/link";
import { services } from "@/lib/services";

export function ServiceList() {
  return (
    <section className="wrap sectors services" id="services" aria-labelledby="services-title">
      <h2 id="services-title">Our services</h2>
      <ul className="term-list">
        {services.map((service) => (
          <li key={service.slug}>
            <h3>{service.navLabel}</h3>
            <p>{service.cardSummary}</p>
            <Link className="button" href={service.path}>
              View {service.navLabel.toLowerCase()}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
