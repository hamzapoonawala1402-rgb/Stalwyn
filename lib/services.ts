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
  formLabel: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  cardSummary: string;
  summary: string;
  image: HeroImage;
  /** Sector slugs this service is commonly briefed for. */
  sectors: string[];
  uses: ServicePoint[];
  steps: ServicePoint[];
  brief: ServicePoint[];
  faqs: readonly [ServiceFaq, ServiceFaq, ServiceFaq, ServiceFaq];
};

export const services: StaffingService[] = [
  {
    slug: "ad-hoc",
    path: "/services/ad-hoc",
    navLabel: "Ad hoc staffing",
    formLabel: "Ad hoc staffing",
    h1: "Ad hoc staffing",
    metaTitle: "Ad Hoc Staffing | Stalwyn Workforce",
    metaDescription:
      "Short-notice cover for a named shift, an absence or an urgent gap at a UK site.",
    cardSummary: "Cover for a named shift or an absence that cannot wait.",
    summary:
      "Ad hoc staffing is for a named shift that cannot wait: sickness, a sudden spike, or an urgent gap. Send the duties, the site and the start time. We propose people who can actually get there.",
    image: heroes.adhoc,
    sectors: [
      "3pl-warehousing",
      "hgv-driving-logistics",
      "event-venues",
      "stadium-staffing",
      "facilities-cleaning",
    ],
    uses: [
      {
        title: "Sickness and other absences",
        detail:
          "Someone cannot attend a shift you have already set. Tell us the tasks, the postcode, the start time and how many people. Same-day or next-day cover is possible only when those facts are known and someone suitable can reach the site.",
      },
      {
        title: "Short spikes",
        detail:
          "A jump you did not have on a plan: an extra dispatch wave, an extra gate, an extra drop. If you can already see several days of the same work, that is temporary or seasonal staffing, not a string of emergencies.",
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
      {
        title: "If the requirement moves",
        detail:
          "A different start time, site or headcount is a change to the same brief. Tell the team handling it. If the gap turns into dates you can already see, the rest is temporary or seasonal staffing rather than a run of emergencies.",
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
          "No. If you can see the dates, send one temporary or seasonal brief. Repeating emergency requests for work you can already see is a weaker plan.",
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
    slug: "temporary-staffing",
    path: "/services/temporary-staffing",
    navLabel: "Temporary staffing",
    formLabel: "Temporary staffing",
    h1: "Temporary staffing",
    metaTitle: "Temporary Staffing UK | Stalwyn Workforce",
    metaDescription:
      "Planned temporary cover for UK employers: projects, known absences and dated assignments, agreed before anyone starts.",
    cardSummary: "Planned cover with a start, and usually an end.",
    summary:
      "Temporary staffing is for work you can plan: a project, a known absence or an assignment with a start and, usually, an end. It is not a peak you already know will rise and fall, and it is not one shift that has to be filled today. You agree the roles, the shifts and the level of support with the Stalwyn team. If you later want to hire someone permanently, that is a separate recruitment brief.",
    image: heroes.tempToPerm,
    sectors: [
      "manufacturing-industrial",
      "3pl-warehousing",
      "office-administration",
      "facilities-cleaning",
      "non-clinical-healthcare",
      "construction-labour",
    ],
    uses: [
      {
        title: "Known absences",
        detail:
          "Planned leave, a secondment or a vacant post with a start and an expected end. Send the duties, the site postcode, the shifts and how many people. A same-day absence is ad hoc cover.",
      },
      {
        title: "Projects and phases",
        detail:
          "A project or a construction phase with a start and an end: the site postcode, the tasks, the shifts and any card the induction accepts. A second site is a second brief.",
      },
      {
        title: "Cover that is steady, not a peak",
        detail:
          "An assignment you can date, where headcount stays level, is temporary staffing. A peak you can already see rising and falling is seasonal staffing. Do not send a season as a string of temporary bookings.",
      },
      {
        title: "A later permanent hire",
        detail:
          "Seeing someone in the role does not convert the booking on its own. If you decide to keep them, we write the permanent duties down and treat that as permanent recruitment.",
      },
    ],
    steps: [
      {
        title: "Agree the level of support",
        detail:
          "We agree the duties, the site, the shifts, the headcount and how closely you want the team involved. A job title on its own is not a brief.",
      },
      {
        title: "People start against that brief",
        detail:
          "The start is the date you named. Whether people can be proposed depends on the duties, any licence or card, and who can reach that postcode.",
      },
      {
        title: "The plan can change",
        detail:
          "If the site, the volume, the shifts or the end date moves, tell the same team. The original brief is the baseline we change. A new site is a new brief.",
      },
    ],
    brief: [
      {
        title: "Dates, duties and headcount",
        detail:
          "Name the tasks, the site postcode, how many people, the shifts and the start. A request for staff, with no tasks, is not a brief.",
      },
      {
        title: "Cards, licences and flagged duties",
        detail:
          "If the work needs a CSCS card, a forklift type or an HGV category, write that down. Food packing, event security and personal care are reviewed before anyone is proposed.",
      },
      {
        title: "Say if a permanent hire might follow",
        detail:
          "If you already know you want someone on your books from day one, use permanent recruitment. If a hire is only a possibility, say so. It is not assumed.",
      },
    ],
    faqs: [
      {
        question: "When is cover seasonal rather than temporary?",
        answer:
          "When you can already date a busy period and headcount may step up and down inside it. That is seasonal staffing. A planned assignment that is not that peak stays on this page.",
      },
      {
        question: "How is this different from ad hoc cover?",
        answer:
          "Ad hoc cover is one shift, or a gap that cannot wait. Temporary staffing is booked before it starts. A week you can already see should not be sent as seven emergencies.",
      },
      {
        question: "Can a temporary booking become a permanent role?",
        answer:
          "Only as its own recruitment brief, with the permanent duties written down. A long temporary assignment does not become permanent because the end date was left blank.",
      },
      {
        question: "Do you promise a start within a set number of days?",
        answer:
          "No. The start is the date on your brief. Whether people can be proposed depends on the duties, any licence or card, and who can reach that postcode.",
      },
    ],
  },
  {
    slug: "seasonal-staffing",
    path: "/services/seasonal-staffing",
    navLabel: "Seasonal staffing",
    formLabel: "Seasonal staffing",
    h1: "Seasonal staffing",
    metaTitle: "Seasonal Staffing UK | Stalwyn Workforce",
    metaDescription:
      "Seasonal teams for dated UK peaks: fulfilment windows, stadium seasons and venue runs, with headcount agreed up front.",
    cardSummary: "Dated peaks where headcount may rise and fall.",
    summary:
      "Seasonal staffing is for a busy period you can already date: a fulfilment window, a stadium season, a run of event dates or a production peak. Headcount can rise and fall inside that window. It is one brief, not a series of emergencies, and it is not a hire you want to keep from day one. We agree the roles and shifts, then change the plan if the dates or volumes move.",
    image: heroes.seasonal,
    sectors: [
      "3pl-warehousing",
      "event-venues",
      "stadium-staffing",
      "manufacturing-industrial",
      "facilities-cleaning",
    ],
    uses: [
      {
        title: "Fulfilment windows",
        detail:
          "A dispatch or packing peak you can date. Send the first shift, the last shift, and whether headcount is flat or stepped. Stalwyn does not keep a national retail calendar and does not invent the volume. The postcode is the building people will work in.",
      },
      {
        title: "Stadium seasons and fixture lists",
        detail:
          "A fixture list or a run of concert dates is one seasonal brief: each call, the posts and the headcount. A rearranged date is added when you know it.",
      },
      {
        title: "Event runs",
        detail:
          "A show or a series of shows with call times you already hold. Front of house, stewarding and set-up are different duties. Hotel and restaurant staffing is not supplied.",
      },
      {
        title: "Production peaks",
        detail:
          "A manufacturing run with a start and an end, where the line needs more people for part of it. Name the tasks and the shifts. A factory peak is not a warehouse picking brief unless the work is actually in the warehouse.",
      },
    ],
    steps: [
      {
        title: "One brief for the window",
        detail:
          "Dates, duties, sites, shifts and how headcount steps. Separate ad hoc requests for dates you already know make the plan harder to keep.",
      },
      {
        title: "Support matches the peak",
        detail:
          "Some clients want a single point of contact through the season. Others want cover booked and then left to run. We agree that level of support at the start.",
      },
      {
        title: "When the calendar moves",
        detail:
          "If the volume, the site or the last shift changes, tell the same team. The original brief is what we adjust. A permanent hire found during the peak needs its own duties.",
      },
    ],
    brief: [
      {
        title: "The calendar",
        detail:
          "First shift, last shift, and whether headcount is flat or stepped. A guess that it gets busy in summer is not a brief.",
      },
      {
        title: "Duties stay specific when volume rises",
        detail:
          "Extra people do not make the task vaguer. Name pick, pack, dispatch, set-up, welcome or the production task. Two sites are two briefs.",
      },
      {
        title: "Flagged duties",
        detail:
          "Food or drink packing, event security and personal care are reviewed before anyone is proposed. A licence or card the peak needs belongs in the same note.",
      },
    ],
    faqs: [
      {
        question: "When is a peak seasonal rather than temporary?",
        answer:
          "When you can already date the busy period and headcount may step up and down inside it. A planned assignment that is not that peak is temporary staffing.",
      },
      {
        question: "Should each matchday be a separate enquiry?",
        answer:
          "No, if you already have the dates. Send one brief with the calls, the posts and the headcount. Add a rearranged date when you know it.",
      },
      {
        question: "Can seasonal cover turn into a permanent role?",
        answer:
          "Only as its own permanent recruitment brief. The season ending, or continuing, does not convert a booking on its own.",
      },
      {
        question: "Do you promise people will be in place before the peak?",
        answer:
          "No. We do not publish a number of days. The duties, any licence and who can reach the postcode decide whether a match is possible. Send the dates before the window starts.",
      },
    ],
  },
  {
    slug: "permanent-hires",
    path: "/services/permanent-hires",
    navLabel: "Permanent recruitment",
    formLabel: "Permanent recruitment",
    h1: "Permanent recruitment",
    metaTitle: "Permanent Recruitment | Stalwyn Workforce",
    metaDescription:
      "Permanent UK recruitment for supervisors, planners, site managers and other hires you want to keep.",
    cardSummary: "Search and shortlisting for roles you want to keep.",
    summary:
      "Permanent recruitment is for someone who will stay on your books: a supervisor, a planner, a site manager, or another operations hire. We shortlist against the duties you set out and arrange interviews with you. It is not a temporary booking with the end date left blank.",
    image: heroes.permanent,
    sectors: [
      "3pl-warehousing",
      "hgv-driving-logistics",
      "construction-labour",
      "office-administration",
      "non-clinical-healthcare",
      "clinical-healthcare",
    ],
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
      {
        title: "If the role changes",
        detail:
          "If the duties, the site or the level of support changes during the search, the same team updates the brief. We do not widen the search past what you have agreed.",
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
          "A shift tomorrow is ad hoc. A dated assignment is temporary staffing, or seasonal staffing if it is a peak. Leaving the end date blank does not turn a booking into a permanent role.",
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
          "Only as its own brief, with the duties of the permanent role written down. It is not an automatic conversion of a temporary or seasonal booking.",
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

const displayOrder = [
  "temporary-staffing",
  "permanent-hires",
  "ad-hoc",
  "seasonal-staffing",
];

export function orderedServices() {
  return displayOrder.map((slug) => {
    const service = services.find((item) => item.slug === slug);
    if (!service) throw new Error(`Missing service ${slug}`);
    return service;
  });
}

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function otherServices(service: StaffingService) {
  return services.filter((item) => item.slug !== service.slug);
}

export function serviceFaqJsonLd(origin: string, service: StaffingService) {
  return {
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

/**
 * Service, FAQ and breadcrumb structured data.
 * JobPosting is omitted: this site does not publish live vacancies.
 */
export function servicePageJsonLd(origin: string, service: StaffingService) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
          { "@type": "ListItem", position: 2, name: "Staffing solutions", item: `${origin}/services` },
          { "@type": "ListItem", position: 3, name: service.h1, item: `${origin}${service.path}` },
        ],
      },
      {
        "@type": "Service",
        "@id": `${origin}${service.path}#service`,
        name: service.h1,
        serviceType: service.formLabel,
        description: service.summary,
        url: `${origin}${service.path}`,
        provider: { "@id": `${origin}/#organization` },
        areaServed: { "@type": "Country", name: "United Kingdom" },
      },
      serviceFaqJsonLd(origin, service),
    ],
  };
}
