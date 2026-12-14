/**
 * Service pages for Stalwyn Workforce (en-GB).
 * Do not add memberships, accreditations or performance figures here.
 */

import type { HeroImage } from "@/lib/heroes";
import { heroes } from "@/lib/heroes";

export type ServicePoint = {
  title: string;
  detail: string;
};

export type ServiceFaq = {
  question: string;
  answer: string;
};

export type StaffingService = {
  slug: string;
  path: string;
  navLabel: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  cardSummary: string;
  summary: string;
  image: HeroImage;
  uses: ServicePoint[];
  steps: ServicePoint[];
  brief: ServicePoint[];
  faqs: readonly [ServiceFaq, ServiceFaq, ServiceFaq, ServiceFaq];
};

export const services: StaffingService[] = [
  {
    slug: "ad-hoc",
    path: "/services/ad-hoc",
    navLabel: "Ad hoc",
    h1: "Ad hoc staffing",
    metaTitle: "Ad Hoc Staffing | Stalwyn Workforce",
    metaDescription:
      "Short-notice cover for a named shift, an absence or an urgent gap at a UK site.",
    cardSummary: "Cover for a named shift or an absence that cannot wait.",
    summary:
      "Ad hoc staffing is for a named shift that cannot wait: sickness, a sudden spike, or an urgent gap. Send the duties, the site and the start time. We propose people who can actually get there.",
    image: heroes.adhoc,
    uses: [
      {
        title: "Sickness and other absences",
        detail:
          "Someone cannot attend a shift you have already set. Tell us the tasks, the postcode, the start time and how many people. Same-day or next-day cover is possible only when those facts are known and someone suitable can reach the site.",
      },
      {
        title: "Short spikes",
        detail:
          "A jump you did not have on a plan: an extra dispatch wave, an extra gate, an extra drop. If you can already see several days of the same work, that belongs on temp to perm, not a string of emergencies.",
      },
      {
        title: "Urgent driving shifts",
        detail:
          "Name the licence the vehicle needs: Class 1 (C+E), Class 2 (C), or 7.5 tonne where that is the category. A request for “a driver”, with no category, cannot be matched in a hurry.",
      },
      {
        title: "Urgent warehouse and venue shifts",
        detail:
          "Name the task: pick, pack, dispatch, front of house, stewarding or set-up. A city name is not a gate. Food packing, and any search or refusal of entry, are reviewed before anyone is proposed.",
      },
    ],
    steps: [
      {
        title: "You send the shift",
        detail:
          "The enquiry asks for the company, the service, the industry, the site, the headcount and the duties. For ad hoc, the start time matters as much as the date.",
      },
      {
        title: "We see who can reach it",
        detail:
          "A match depends on the duties, any licence or card, and who can be at that postcode for the start. We do not publish a turnaround in hours.",
      },
      {
        title: "Checks still apply",
        detail:
          "Right to work is checked before a start. Where the duty needs a forklift record, a CSCS card, an HGV licence or an SIA licence, that is still asked for. Short notice does not remove the check.",
      },
    ],
    brief: [
      {
        title: "Three facts that have to be in",
        detail:
          "The actual tasks, the site postcode, and how many people. Without those, there is nothing reliable to match.",
      },
      {
        title: "Time and licences",
        detail:
          "Put the start time in the same note, and name any licence, card or truck type the shift uses.",
      },
      {
        title: "Duties that need a closer look",
        detail:
          "Tick HGV driving, food or drink packing or labelling, cleaning food-production lines, event security, or personal care when they are part of the role.",
      },
    ],
    faqs: [
      {
        question: "Can you fill a shift today?",
        answer:
          "Sometimes, once the duties, the site and the headcount are known, and someone suitable can reach that postcode for the start time. We do not offer a same-day promise that ignores the licence or the distance.",
      },
      {
        question: "Is a week of extra shifts still ad hoc?",
        answer:
          "No. If you can see the dates, send one temp-to-perm brief. Repeating emergency requests for work you can already see is a weaker plan.",
      },
      {
        question: "Which urgent shifts need a closer look?",
        answer:
          "HGV driving, food or drink packing or labelling, event security, searches or refusing entry, and personal care. Say so on the enquiry so those duties are reviewed before anyone is proposed.",
      },
      {
        question: "Do the same checks apply at short notice?",
        answer:
          "Yes. Right to work is still checked. Where the duty needs a forklift record, a CSCS card, an HGV licence or an SIA licence, that is still asked for before anyone is proposed.",
      },
    ],
  },
  {
    slug: "temp-to-perm",
    path: "/services/temp-to-perm",
    navLabel: "Temp to perm",
    h1: "Temp to perm",
    metaTitle: "Temp to Perm Staffing | Stalwyn Workforce",
    metaDescription:
      "Temporary UK assignments with a route to hire the person into a permanent role.",
    cardSummary: "A temporary start, with the option to hire permanently.",
    summary:
      "Temp to perm starts as a temporary assignment and can become a permanent hire. Someone works the dates and duties you agree. If the fit is right, we recruit them onto your books.",
    image: heroes.tempToPerm,
    uses: [
      {
        title: "A trial you can date",
        detail:
          "You want to see someone in the role before you hire them. Send the start, how long the temporary period is expected to run, the duties, the site and the shifts.",
      },
      {
        title: "Peaks that may lead to a hire",
        detail:
          "A fulfilment window, a stadium season or a construction phase can begin as temporary cover. If you may keep someone afterwards, say that at the start so the permanent role is not an afterthought.",
      },
      {
        title: "Projects and known absences",
        detail:
          "A project or a cover period with an end date is still temp to perm when a permanent job may follow. The duties and the shift pattern are agreed before anyone is proposed.",
      },
      {
        title: "The permanent step",
        detail:
          "Hiring the person is its own decision. We write the permanent duties down and coordinate the move onto your books. A long temporary assignment does not become permanent because the end date was left blank.",
      },
    ],
    steps: [
      {
        title: "Agree the assignment",
        detail:
          "Dates, duties, site postcode, headcount and shifts. If headcount steps up inside a peak, say so in the one brief rather than as separate emergencies.",
      },
      {
        title: "Someone starts",
        detail:
          "They work the temporary assignment you described. You see the fit on the site, on the shifts you named.",
      },
      {
        title: "You decide on the hire",
        detail:
          "If you want them permanently, tell us what the ongoing role involves. We treat that as a permanent brief, not an automatic conversion of the shift booking.",
      },
    ],
    brief: [
      {
        title: "The temporary period",
        detail:
          "First shift, expected length, tasks, site postcode, how many people, and the shift pattern. A request for “warehouse staff” with no tasks is not a brief.",
      },
      {
        title: "The role you might keep",
        detail:
          "Say what the permanent job would involve and when you would want to decide. If you already know you want a hire from day one, use permanent hires instead.",
      },
      {
        title: "Cards, licences and flagged duties",
        detail:
          "If the work needs a CSCS card, a forklift type or an HGV category, write that down. Food packing, event security and personal care are reviewed before anyone is proposed.",
      },
    ],
    faqs: [
      {
        question: "How is this different from ad hoc cover?",
        answer:
          "Ad hoc is one shift, or a gap that cannot wait. Temp to perm is a dated assignment, with the option to hire afterwards. A season or a phase you can already see should be booked this way, not as a run of same-day requests.",
      },
      {
        question: "How is this different from a permanent hire?",
        answer:
          "A permanent hire is someone you want on your books from the start, with a shortlist and interviews. Temp to perm begins as a temporary assignment. The permanent step happens only if you decide to keep them.",
      },
      {
        question: "Can one brief cover several sites?",
        answer:
          "No. Each site postcode is its own brief. A retail warehouse, a stadium gate and a construction phase do not share a shift pattern, or the same people who can reach them.",
      },
      {
        question: "Do you promise a start within a set number of days?",
        answer:
          "No. The start is the date on your brief. Whether people can be proposed depends on the duties, any licence or card, and who can reach that postcode.",
      },
    ],
  },
  {
    slug: "permanent-hires",
    path: "/services/permanent-hires",
    navLabel: "Permanent hires",
    h1: "Permanent hires",
    metaTitle: "Permanent Hires | Stalwyn Workforce",
    metaDescription:
      "Permanent UK recruitment for supervisors, planners, site managers and other hires you want to keep.",
    cardSummary: "Search and shortlisting for roles you want to keep.",
    summary:
      "Permanent recruitment is for someone who will stay: a supervisor, a planner, a site manager, or another operations hire. We shortlist against the duties you set out and arrange interviews with you.",
    image: heroes.permanent,
    uses: [
      {
        title: "Supervisors",
        detail:
          "Say what they supervise: a warehouse shift, a venue floor, or a gang on site. Include the shifts, the headcount they are responsible for, and the experience that matters. The job title is not the duty list.",
      },
      {
        title: "Transport planners",
        detail:
          "Planning trunks, multi-drop rounds or yard work. The licence categories your operation uses, and the pattern of the work, belong in the brief. A planner is not booked as a driver unless driving is part of the role.",
      },
      {
        title: "Site managers",
        detail:
          "A construction or operations site: the package, the postcode, and what the manager is accountable for. Name the card, ticket or experience your site requires. We do not assume a qualification from the title.",
      },
      {
        title: "Other operations hires",
        detail:
          "The same search applies to a role you want to keep that is not one of those titles, including non-clinical healthcare and clinical care posts. Write the tasks as they will be done.",
      },
    ],
    steps: [
      {
        title: "Describe the role",
        detail:
          "Tasks, site, equipment or licences, and the experience that matters. Search and shortlisting follow that description, not the job title alone.",
      },
      {
        title: "We shortlist",
        detail:
          "We put forward people against the duties you wrote. We do not publish how many days a search will take. The duties and the site decide whether a shortlist is possible.",
      },
      {
        title: "You interview",
        detail:
          "Interview times are arranged with you. The start date is the one on the brief. A shift tomorrow is ad hoc cover, not this search.",
      },
    ],
    brief: [
      {
        title: "The role as it will be done",
        detail:
          "Day-to-day tasks, the site, any licence or card, and what good looks like after the person has settled. Interview questions are easier when that is written down.",
      },
      {
        title: "What this search is not",
        detail:
          "A shift tomorrow is ad hoc. A dated assignment you may later convert is temp to perm. Leaving the end date blank does not turn a booking into a permanent role.",
      },
      {
        title: "One site, one brief",
        detail:
          "If the hire covers two sites, say how their time is split. People who can reach each postcode are not the same list.",
      },
    ],
    faqs: [
      {
        question: "Do you recruit supervisors as well as operatives?",
        answer:
          "Yes, when the brief describes the role as it will be done. Supervisors, transport planners and site managers are searched against those duties, not against the title alone.",
      },
      {
        question: "How long does a permanent search take?",
        answer:
          "We do not publish a number of days. Interview times are arranged with you. The start date is the one on the brief. The duties and the site decide whether a shortlist is possible.",
      },
      {
        question: "Can a temporary booking be turned into a permanent role?",
        answer:
          "Yes, as its own brief, with the duties of the permanent role written down. That is the temp-to-perm route. It is not an automatic conversion of a shift booking.",
      },
      {
        question: "Which roles can a permanent brief cover?",
        answer:
          "Operations and site roles you want to keep, including warehouse supervision, transport planning, venue and construction management, administration, cleaning, and both non-clinical and clinical healthcare posts.",
      },
    ],
  },
];

function validateServices(list: StaffingService[]) {
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  const slugs = new Set<string>();
  for (const service of list) {
    if (slugs.has(service.slug)) throw new Error(`Duplicate service slug ${service.slug}`);
    slugs.add(service.slug);
    if (service.path !== `/services/${service.slug}`) {
      throw new Error(`Path mismatch for ${service.slug}`);
    }
    if (service.metaTitle.length >= 60) {
      throw new Error(`${service.slug} title is ${service.metaTitle.length} characters`);
    }
    if (service.metaDescription.length >= 155) {
      throw new Error(`${service.slug} description is ${service.metaDescription.length} characters`);
    }
    if (titles.has(service.metaTitle)) throw new Error(`Duplicate service title ${service.metaTitle}`);
    if (descriptions.has(service.metaDescription)) {
      throw new Error(`Duplicate service description on ${service.slug}`);
    }
    titles.add(service.metaTitle);
    descriptions.add(service.metaDescription);
    if (service.faqs.length !== 4) throw new Error(`${service.slug} needs 4 FAQs`);
  }
}

validateServices(services);

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function otherServices(service: StaffingService) {
  return services.filter((item) => item.slug !== service.slug);
}

export function serviceFaqJsonLd(origin: string, service: StaffingService) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${origin}${service.path}#service-faq`,
    url: `${origin}${service.path}#service-faq`,
    inLanguage: "en-GB",
    isPartOf: { "@id": `${origin}/#website` },
    mainEntity: service.faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
