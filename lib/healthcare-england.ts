/**
 * Healthcare recruitment for England (en-GB).
 * Non-clinical hospital roles in England. Clinical care is a separate England brief.
 * Do not add framework places, CQC registration, or performance figures here.
 */

import { getRegion } from "./locations";

export type HealthcarePoint = {
  title: string;
  detail: string;
};

export type HealthcareFaq = {
  question: string;
  answer: string;
};

export const healthcareEngland = {
  path: "/healthcare-recruitment",
  navLabel: "Healthcare",
  h1: "Healthcare recruitment in England",
  metaTitle: "Healthcare Recruitment England | Stalwyn Workforce",
  metaDescription:
    "Non-clinical recruitment for hospitals in England: porters, domestic teams, ward hosts and receptionists. Nurses are a separate brief.",
  summary:
    "Healthcare recruitment on this page is for hospitals and other healthcare buildings in England. The roles are hospital porters, domestic and hygiene teams, ward hosts and medical receptionists. Registered nurses and healthcare assistants are a separate clinical brief. The only office is in Leeds.",
  roles: [
    {
      title: "Hospital porters",
      detail: "Moves the brief names inside an English hospital. Not treatment and not personal care.",
    },
    {
      title: "Domestic and hygiene teams",
      detail: "Ward and department cleaning to the specification that hospital gives.",
    },
    {
      title: "Ward hosts",
      detail: "Non-clinical ward support, such as meeting visitors or serving meals and drinks. Not medication.",
    },
    {
      title: "Medical receptionists",
      detail: "Booking-in and the desk duties you list. Not triage and not clinical advice.",
    },
  ] as HealthcarePoint[],
  context: [
    {
      title: "NHS trusts in England",
      detail:
        "A brief for this page names a hospital or healthcare building in England. NHS trusts in England are not the same organisations as NHS health boards in Scotland or Wales. A trust headquarters is not the ward. Send the postcode of the building where people will work. Stalwyn does not claim a place on an NHS framework or a contract with any trust.",
    },
    {
      title: "The posts we recruit",
      detail:
        "Portering, domestic and hygiene work, ward hosting and medical reception, as the site defines those tasks. Portering can include moving post, linen, specimens, equipment, or accompanying a patient when that is not treatment and not personal care. A ward host does not give medication. Medical reception is booking-in and the calls the brief lists, not triage and not clinical advice.",
    },
    {
      title: "Temporary, permanent and a named shift",
      detail:
        "A dated run of domestic or portering shifts is temporary or seasonal staffing. A non-clinical post the site wants to keep, such as a reception desk or a portering supervisor, is permanent recruitment. One absence or one shift is ad hoc cover. We do not publish a turnaround in hours. The hospital postcode, the duties and who can reach them decide whether a match is possible.",
    },
    {
      title: "Every part of England still needs a postcode",
      detail:
        "London and the South East, the Midlands, the North West, and Yorkshire and the North East each have a regional page. The East of England does not. The South West of England is not South Wales. A hospital in Cambridge, Norwich, Bristol or Plymouth is still an English postcode on this page. There is no Stalwyn office in any of those cities.",
    },
  ] as HealthcarePoint[],
  briefing: [
    {
      title: "The hospital postcode, not the trust name",
      detail:
        "Write the duties, the headcount, the shifts and the English postcode of the site. A trust that runs several hospitals is several briefs when the buildings are not the same place.",
    },
    {
      title: "Duties this page does not take",
      detail:
        "Nursing, healthcare assistant work and personal care are not supplied from this page. For a hospital in England, send those duties on the clinical care brief. Flag personal care on the enquiry so a portering or reception request is not treated as that work.",
    },
    {
      title: "Checks the brief has to ask for",
      detail:
        "Right to work in the UK is checked before a start. A basic DBS check is requested where you ask for one. A standard or enhanced check is requested only where the role is eligible and the brief asks. An enhanced certificate is not automatic for portering, domestic work or reception. Vaccination or occupational-health documents are asked for only when the brief names a document the person already holds. Stalwyn does not claim Care Quality Commission registration.",
    },
  ] as HealthcarePoint[],
  faqs: [
    {
      question: "Do you recruit nurses or healthcare assistants in England?",
      answer:
        "Not on this page. Registered nurses and healthcare assistants for hospitals in England are recruited on the clinical care page. This page is porters, domestic teams, ward hosts and medical receptionists.",
    },
    {
      question: "Does this page cover Scotland or Wales?",
      answer:
        "No. Scotland and Wales are not briefed here. Use the non-clinical healthcare sector page for a UK hospital role, and the Scotland or Wales and South West regional page for the journey. This page needs an English postcode.",
    },
    {
      question: "Are you on an NHS framework?",
      answer:
        "No. Stalwyn does not claim a place on an NHS framework, a contract with any trust, or registration with the Care Quality Commission.",
    },
    {
      question: "Will each person have an enhanced DBS certificate?",
      answer:
        "No. We request the check you ask for, and only a standard or enhanced check where the role is eligible. An enhanced certificate is not automatic for portering, domestic work or medical reception.",
    },
  ] as [HealthcareFaq, HealthcareFaq, HealthcareFaq, HealthcareFaq],
  englandRegionSlugs: [
    "london-south-east",
    "midlands",
    "north-west",
    "yorkshire-north-east",
  ],
};

function validateHealthcareEngland() {
  const page = healthcareEngland;
  if (page.metaTitle.length >= 60) {
    throw new Error(`Healthcare title is ${page.metaTitle.length} characters`);
  }
  if (page.metaDescription.length >= 155) {
    throw new Error(`Healthcare description is ${page.metaDescription.length} characters`);
  }
  if (page.faqs.length !== 4) throw new Error("Healthcare page needs 4 FAQs");
  if (page.context.length < 4) throw new Error("Healthcare page needs England context");
  const questions = new Set<string>();
  for (const faq of page.faqs) {
    if (questions.has(faq.question)) throw new Error("Duplicate healthcare FAQ");
    questions.add(faq.question);
    if (!faq.answer.trim()) throw new Error("Empty healthcare FAQ");
  }
  for (const slug of page.englandRegionSlugs) {
    if (!getRegion(slug)) throw new Error(`Missing England region ${slug}`);
  }
}

validateHealthcareEngland();

export function healthcareFaqJsonLd(origin: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${origin}${healthcareEngland.path}#healthcare-faq`,
    url: `${origin}${healthcareEngland.path}#healthcare-faq`,
    inLanguage: "en-GB",
    isPartOf: { "@id": `${origin}/#website` },
    mainEntity: healthcareEngland.faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
