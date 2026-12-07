import { services } from "@/lib/content";

export function ServiceList() {
  return (
    <section className="wrap sectors services" id="services" aria-labelledby="services-title">
      <h2 id="services-title">Staffing services</h2>
      <ul className="term-list">
        {services.map((service) => (
          <li key={service.id} id={service.id}>
            <h3>{service.title}</h3>
            <p>{service.summary}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
