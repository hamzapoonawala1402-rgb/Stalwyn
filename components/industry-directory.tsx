import Image from "next/image";
import Link from "next/link";
import { industryPreviews } from "@/lib/imagery";

export function IndustryDirectory({
  heading = "Industries",
  headingLevel = "h2",
}: {
  heading?: string;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <section className="wrap sectors industry-directory" id="industries" aria-labelledby="industries-title">
      <Heading id="industries-title">{heading}</Heading>
      <ul className="industry-grid">
        {industryPreviews.map((item) => (
          <li key={item.title}>
            {item.image ? (
              <div className="editorial-frame">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  sizes="(max-width: 700px) calc(100vw - 48px), (max-width: 1100px) 46vw, 400px"
                  style={{ objectFit: "cover", objectPosition: item.image.objectPosition }}
                />
              </div>
            ) : null}
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
            <Link href={item.href}>{item.linkLabel}</Link>
          </li>
        ))}
      </ul>
      <p className="image-note">
        Photographs are illustrative. They do not show Stalwyn employees, placements or clients.
      </p>
    </section>
  );
}
