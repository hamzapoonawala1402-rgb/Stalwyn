import { industries } from "@/lib/content";

export function IndustryList() {
  return (
    <section className="wrap sectors industries" id="industries" aria-labelledby="industries-title">
      <h2 id="industries-title">Industries we serve</h2>
      <ul className="term-list">
        {industries.map((industry) => (
          <li key={industry.title}>
            <h3>{industry.title}</h3>
            <p>{industry.summary}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
