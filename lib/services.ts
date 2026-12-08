/**
 * Service pages for Stalwyn Workforce (en-GB).
 * Unconfirmed memberships are marked [PLACEHOLDER] and are not stated as held.
 */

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
  uses: ServicePoint[];
  brief: ServicePoint[];
  faqs: readonly [ServiceFaq, ServiceFaq, ServiceFaq, ServiceFaq];
};

const recMembership =
  "Recruitment & Employment Confederation membership: [PLACEHOLDER]. This is not stated as held.";

export const services: StaffingService[] = [
  {
    slug: "temporary-seasonal-staffing",
    path: "/services/temporary-seasonal-staffing",
    navLabel: "Temporary & seasonal",
    h1: "Temporary and seasonal staffing",
    metaTitle: "Temporary & Seasonal Staff | Stalwyn Workforce",
    metaDescription:
      "Temporary and seasonal teams for UK retail peaks, stadium seasons and construction phases, with duties and shifts agreed first.",
    cardSummary: "Planned cover for retail peaks, stadium seasons and construction phases.",
    summary:
      "Temporary and seasonal staffing is for work you can plan. A temporary assignment has a start, and often an end. A seasonal booking is a peak, a stadium season or a construction phase you can already date. Headcount can rise and fall inside that window. It is not one shift that has to be filled today, and it is not a hire you want to keep.",
    uses: [
      {
        title: "Retail peaks",
        detail:
          "A fulfilment window or a launch you can date. Send the first shift, the last shift, and whether headcount is flat or stepped. Stalwyn does not keep a national retail calendar and does not invent the volume. The postcode is the building people will work in, not the head office.",
      },
      {
        title: "Stadium seasons",
        detail:
          "A fixture list or a run of concert dates is one seasonal brief: each call, the posts and the headcount. A rearranged date is added when you know it. Do not send a season you can already see as a string of separate emergencies.",
      },
      {
        title: "Construction phases",
        detail:
          "A package with a start and an end: the site postcode, the phase, the shifts and the card your induction accepts. A second site is a second brief. Plant and trades are included only when the brief names them.",
      },
      {
        title: "Planned assignments that are not a peak",
        detail:
          "A project or a known absence with dates is temporary staffing even when it is not a season. The duties, the site and the shift pattern are still agreed before anyone is proposed.",
      },
    ],
    brief: [
      {
        title: "Dates, duties and headcount",
        detail:
          "Name the tasks, the site postcode, how many people, the shifts and the start. A request for warehouse staff, event staff or site staff, with no tasks, is not a brief.",
      },
      {
        title: "Cards, licences and flagged duties",
        detail:
          "If the phase needs a CSCS card, a forklift type or an HGV category, write that down. Food or drink packing, event security and personal care are reviewed before anyone is proposed. Clinical care in England is a separate brief, not a site phase.",
      },
      {
        title: "Memberships not confirmed",
        detail: recMembership,
      },
    ],
    faqs: [
      {
        question: "When is a peak seasonal rather than temporary?",
        answer:
          "When you can already date the busy period, and headcount may step up and down inside it. A planned assignment that is not that peak is temporary staffing. Both are on this page. Last-minute cover and permanent recruitment are not.",
      },
      {
        question: "Can one brief cover a shop, a stadium and a site?",
        answer:
          "No. Each site postcode is its own brief. A retail warehouse, a stadium gate and a construction phase do not share a shift pattern, or the same people who can reach them.",
      },
      {
        question: "How is this different from last-minute cover?",
        answer:
          "Last-minute cover is one shift, or a gap that cannot wait. A season or a phase you can already see should be booked before it starts, not as a run of same-day requests.",
      },
      {
        question: "Do you promise a start within a set number of days?",
        answer:
          "No. The start is the date on your brief. Whether people can be proposed depends on the duties, any licence or card, and who can reach that postcode.",
      },
    ],
  },
  {
    slug: "ad-hoc-emergency-cover",
    path: "/services/ad-hoc-emergency-cover",
    navLabel: "Ad hoc cover",
    h1: "Ad hoc and last-minute shift cover",
    metaTitle: "Ad Hoc Shift Cover UK | Stalwyn Workforce",
    metaDescription:
      "Same-day and next-day cover for sickness, spikes and urgent HGV, warehouse or venue shifts. A match depends on the site and the duties.",
    cardSummary: "Same-day and next-day cover for sickness, spikes and urgent shifts.",
    summary:
      "Ad hoc cover is for a named shift that cannot wait: sickness, a sudden spike, or an urgent gap in an HGV cab, a warehouse or a venue. It is not a plan for a whole season, and it is not a permanent search. We do not promise a clock time. Whether someone can be proposed depends on the duties, any licence, and who can reach the site.",
    uses: [
      {
        title: "Sickness and other absences",
        detail:
          "Someone cannot attend a shift you have already set. Send the tasks, the postcode, the start time and how many people. Same-day or next-day cover is possible only when those facts are known and someone suitable can get there.",
      },
      {
        title: "Short spikes",
        detail:
          "A jump you did not have on a plan: an extra dispatch wave, an extra gate, an extra drop. If you can already see several days of the same spike, that is temporary or seasonal staffing, not a series of emergencies.",
      },
      {
        title: "Urgent HGV shifts",
        detail:
          "The category is part of the brief: Class 1 (C+E), Class 2 (C), or 7.5 tonne (usually C1), as the vehicle requires. A request for a driver, with no category, cannot be matched in a hurry. A DVLA share code, Driver CPC where it applies, and the tachograph card where the vehicle is in scope are still asked for.",
      },
      {
        title: "Urgent warehouse and venue shifts",
        detail:
          "Name the task: pick, pack, dispatch, front of house, stewarding or set-up. Food packing, and any search or refusal of entry, are reviewed before anyone is proposed. A city name is not a gate.",
      },
    ],
    brief: [
      {
        title: "The three facts that have to be in",
        detail:
          "The actual tasks, the site postcode, and how many people. Without those, there is nothing reliable to match. A start time and any licence or card belong in the same note.",
      },
      {
        title: "Checks still apply",
        detail:
          "Right to work is checked before a start. A forklift record, a CSCS card, an HGV licence or an SIA licence is asked for where the duty needs it. Short notice does not remove the check. SIA Approved Contractor Scheme: [PLACEHOLDER]. This is not stated as held.",
      },
      {
        title: "Memberships not confirmed",
        detail: recMembership,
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
          "No. If you can see the dates, send one temporary or seasonal brief. Repeating emergency requests for a peak you can already see is a weaker plan.",
      },
      {
        question: "Which urgent shifts need a closer look?",
        answer:
          "HGV driving, food or drink packing or labelling, event security, searches or refusing entry, and personal care. Say so on the enquiry. Personal care and clinical care for a hospital in England are a separate brief, not a general urgent shift.",
      },
      {
        question: "Do the same checks apply at short notice?",
        answer:
          "Yes. Right to work is still checked. Where the duty needs a forklift record, a CSCS card, an HGV licence or an SIA licence, that is still asked for before anyone is proposed.",
      },
    ],
  },
  {
    slug: "permanent-recruitment",
    path: "/services/permanent-recruitment",
    navLabel: "Permanent recruitment",
    h1: "Permanent operations and site recruitment",
    metaTitle: "Permanent Site Recruitment | Stalwyn Workforce",
    metaDescription:
      "Permanent UK recruitment for supervisors, transport planners, site managers and other operations hires you want to keep.",
    cardSummary: "Supervisors, transport planners, site managers and other hires you want to keep.",
    summary:
      "Permanent recruitment is the search for someone who will stay on your books: a supervisor, a transport planner, a site manager, or another operations hire. We shortlist against the duties and experience you set out, and we coordinate interviews. It is not a temporary booking with the end date left blank.",
    uses: [
      {
        title: "Supervisors",
        detail:
          "Say what they supervise: a warehouse shift, a venue floor, or a gang on site. Include the shifts, the headcount they are responsible for, and the experience that matters. The job title is not the duty list.",
      },
      {
        title: "Transport planners",
        detail:
          "Planning trunks, multi-drop rounds or yard work. The licence categories your operation uses, and the pattern of the work, belong in the brief. A planner is not booked as a driver unless driving is part of the role, in which case say so.",
      },
      {
        title: "Site managers",
        detail:
          "A construction or operations site: the package, the postcode, and what the manager is accountable for. Name the card, ticket or experience your site requires. We do not assume a qualification from the title.",
      },
      {
        title: "Other permanent operations hires",
        detail:
          "The same search applies to a role you want to keep that is not one of those three titles. Write the tasks as they will be done. A clinical post in England is recruited on the clinical care brief, not as an operations search.",
      },
    ],
    brief: [
      {
        title: "The role as it will be done",
        detail:
          "Tasks, site, equipment or licences, and the experience that matters. Search and shortlisting follow that description. Interview times are arranged with you. The start date is the one on the brief.",
      },
      {
        title: "What this search is not",
        detail:
          "A shift tomorrow is ad hoc cover. A dated season or construction phase is temporary and seasonal staffing. We do not publish how many days a search will take.",
      },
      {
        title: "Memberships not confirmed",
        detail: recMembership,
      },
    ],
    faqs: [
      {
        question: "How is this different from temporary staffing?",
        answer:
          "Temporary staffing has a start and usually an end. Permanent recruitment is a hire who stays, with a shortlist and interviews. A long temporary assignment does not become permanent because the end date was left blank.",
      },
      {
        question: "Do you recruit supervisors and planners as well as operatives?",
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
          "Only as its own recruitment brief, with the duties of the permanent role written down. It is not an automatic conversion of a shift booking.",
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
