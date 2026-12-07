import Link from "next/link";
import { sectors } from "@/lib/sectors";

export function SectorList() {
  return (
    <section className="wrap sectors" id="sectors" aria-labelledby="sectors-title">
      <h2 id="sectors-title">Sectors</h2>
      <ul className="term-list">
        {sectors.map((sector) => (
          <li key={sector.slug}>
            <h3>
              <Link href={sector.path}>{sector.navLabel}</Link>
            </h3>
            <p>{sector.cardSummary}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
