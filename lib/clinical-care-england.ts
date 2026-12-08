/**
 * Clinical care recruitment for hospitals in England (en-GB).
 * Registered nurses and healthcare assistants only, as the brief names them.
 * Do not add CQC registration, an NHS framework place, or performance figures here.
 */

import { getRegion } from "./locations";

export type ClinicalPoint = {
  title: string;
  detail: string;
};

export type ClinicalFaq = {
  question: string;
  answer: string;
};

const recMembership =
  "Recruitment & Employment Confederation membership: [PLACEHOLDER]. This is not stated as held.";

export const clinicalCareEngland = {
  path: "/clinical-care",
  navLabel: "Clinical care",
  h1: "Clinical care recruitment in England",
  metaTitle: "Clinical Care Recruitment England | Stalwyn Workforce",
  metaDescription:
    "Registered nurses and healthcare assistants for hospitals in England. The brief names the ward, the register and the postcode.",
  summary:
    "Clinical care on this page is for hospitals and other healthcare buildings in England. The roles are registered nurses and healthcare assistants, including personal care where the brief describes it. Porters, domestic teams, ward hosts and medical receptionists stay on the non-clinical brief. The only office is in Leeds. Stalwyn does not claim Care Quality Commission registration or a place on an NHS framework.",
  roles: [
    {
      title: "Registered nurses",
      detail:
        "The part of the Nursing and Midwifery Council register the ward needs, named in the brief. We ask for the PIN before anyone is proposed.",
    },
    {
      title: "Healthcare assistants",
      detail:
        "Personal care and the other ward tasks the brief lists. A healthcare assistant is not booked as a registered nurse.",
    },
  ] as ClinicalPoint[],
  context: [
    {
      title: "Hospitals in England",
      detail:
        "The site is a hospital or other healthcare building in England. NHS trusts in England are not Scottish or Welsh health boards. A trust headquarters is not the ward. Send the postcode of the building where the shift runs. Scotland and Wales are not briefed on this page.",
    },
    {
      title: "Registered nurses",
      detail:
        "Write the part of the register the ward needs, such as adult, mental health, children's, or learning disabilities nursing. We ask for the NMC personal identification number before anyone is proposed. We do not claim Nursing and Midwifery Council approval of the agency, and we do not run revalidation. A nurse is not proposed against a healthcare assistant request.",
    },
    {
      title: "Healthcare assistants",
      detail:
        "Personal care and the other tasks the ward already gives to healthcare assistants belong in the brief, in the ward's own words. Healthcare assistant is not a protected title. The person does not practise as a registered nurse. A different registered profession is taken only when the brief names that profession and the register it uses.",
    },
    {
      title: "Temporary, permanent and a named shift",
      detail:
        "A dated run of shifts is temporary or seasonal staffing. A clinical post the ward wants to keep is permanent recruitment. One absence is ad hoc cover. We do not publish a turnaround in hours. The PIN, the eligible disclosure check and whether someone can reach that English postcode still apply when the shift is soon.",
    },
  ] as ClinicalPoint[],
  briefing: [
    {
      title: "The ward, the duties and the English postcode",
      detail:
        "Name the tasks, the headcount, the shifts and the hospital postcode. A trust with two hospitals is two briefs. Portering, cleaning and reception are not added to a nursing brief to make up the headcount.",
    },
    {
      title: "The register, or the tasks an assistant will do",
      detail:
        "For a nurse, name the part of the NMC register. For a healthcare assistant, list the personal care and the other tasks. Do not use a job title alone. Medication is included only when the brief says the ward already gives that task to that role.",
    },
    {
      title: "Checks before anyone is proposed",
      detail:
        "Right to work in the UK is checked before a start. A nurse is not proposed without the NMC PIN the ward named. Where the role is regulated activity, we ask for the enhanced DBS check that role is eligible for, including a barred list check where the role requires one. A basic certificate is not treated as enough for that role. Occupational-health documents are asked for only when the brief names a document the person already holds. We do not run a clinic. " +
        recMembership,
    },
  ] as ClinicalPoint[],
  faqs: [
    {
      question: "Which clinical roles do you recruit in England?",
      answer:
        "Registered nurses and healthcare assistants for hospitals in England, as the brief describes the ward. Another registered clinical profession is taken only when the brief names the profession and the register. Porters, domestic teams, ward hosts and receptionists are a separate non-clinical brief.",
    },
    {
      question: "Does this page cover Scotland or Wales?",
      answer:
        "No. Clinical care is recruited for hospitals in England. A hospital in Scotland or Wales is not briefed here. The South West of England is England, and still needs the hospital postcode.",
    },
    {
      question: "Are you registered with the Care Quality Commission?",
      answer:
        "No. Stalwyn does not claim Care Quality Commission registration, Nursing and Midwifery Council approval, or a place on an NHS framework.",
    },
    {
      question: "Is a healthcare assistant proposed as a nurse?",
      answer:
        "No. A registered nurse needs the part of the NMC register the ward named. A healthcare assistant does the tasks in the brief and is not put forward as a nurse.",
    },
  ] as [ClinicalFaq, ClinicalFaq, ClinicalFaq, ClinicalFaq],
  englandRegionSlugs: [
    "london-south-east",
    "midlands",
    "north-west",
    "yorkshire-north-east",
  ],
};

function validateClinicalCare() {
  const page = clinicalCareEngland;
  if (page.metaTitle.length >= 60) {
    throw new Error(`Clinical title is ${page.metaTitle.length} characters`);
  }
  if (page.metaDescription.length >= 155) {
    throw new Error(`Clinical description is ${page.metaDescription.length} characters`);
  }
  if (page.faqs.length !== 4) throw new Error("Clinical page needs 4 FAQs");
  if (page.roles.length < 2) throw new Error("Clinical page needs roles");
  const questions = new Set<string>();
  for (const faq of page.faqs) {
    if (questions.has(faq.question)) throw new Error("Duplicate clinical FAQ");
    questions.add(faq.question);
    if (!faq.answer.trim()) throw new Error("Empty clinical FAQ");
  }
  for (const slug of page.englandRegionSlugs) {
    if (!getRegion(slug)) throw new Error(`Missing England region ${slug}`);
  }
}

validateClinicalCare();

export function clinicalFaqJsonLd(origin: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${origin}${clinicalCareEngland.path}#clinical-faq`,
    url: `${origin}${clinicalCareEngland.path}#clinical-faq`,
    inLanguage: "en-GB",
    isPartOf: { "@id": `${origin}/#website` },
    mainEntity: clinicalCareEngland.faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
