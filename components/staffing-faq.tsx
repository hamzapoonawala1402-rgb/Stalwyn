import { faqs, type RichPart } from "@/lib/content";

function RichText({ parts }: { parts: RichPart[] }) {
  return parts.map((part, index) =>
    typeof part === "string" ? (
      <span key={index}>{part}</span>
    ) : (
      <a key={index} href={part.href}>
        {part.label}
      </a>
    ),
  );
}

export function StaffingFaq() {
  return (
    <section className="wrap staffing-faq" aria-labelledby="faq-title">
      <h2 id="faq-title">Staffing enquiries</h2>
      <ul className="term-list">
        {faqs.map((item) => (
          <li key={item.question}>
            <h3>{item.question}</h3>
            <p>
              <RichText parts={item.answer} />
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
