export type Point = {
  title: string;
  detail: string;
};

export function PointSection({
  id,
  title,
  lede,
  points,
}: {
  id: string;
  title: string;
  lede?: string;
  points: readonly Point[];
}) {
  const headingId = `${id}-title`;
  return (
    <section className="wrap staffing-faq" aria-labelledby={headingId}>
      <h2 id={headingId}>{title}</h2>
      {lede ? <p className="lede">{lede}</p> : null}
      <ul className="term-list">
        {points.map((point) => (
          <li key={point.title}>
            <h3>{point.title}</h3>
            <p>{point.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
