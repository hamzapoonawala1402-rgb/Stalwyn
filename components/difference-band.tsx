import { difference } from "@/lib/content";

export function DifferenceBand() {
  return (
    <section className="wrap points" aria-labelledby="difference-title">
      <h2 id="difference-title">{difference.title}</h2>
      <ul>
        {difference.points.map((point) => (
          <li key={point.title}>
            <h3>{point.title}</h3>
            <p>{point.summary}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
