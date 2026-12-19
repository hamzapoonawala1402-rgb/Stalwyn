import type { Metadata } from "next";

export type PageSection = {
  heading: string;
  paragraphs: string[];
};

export type PageLink = {
  href: string;
  label: string;
};

export type PageKind = "service" | "sector" | "location" | "insight";

export type InfoPage = {
  slug: string;
  path: string;
  kind: PageKind;
  title: string;
  description: string;
  h1: string;
  summary: string;
  sections: PageSection[];
  related: PageLink[];
};

export const kindLabel: Record<PageKind, PageLink> = {
  service: { href: "/services", label: "Staffing solutions" },
  sector: { href: "/sectors", label: "Industries" },
  location: { href: "/locations", label: "Locations" },
  insight: { href: "/insights", label: "Insights" },
};

const findStaff: PageLink = { href: "/request-staff", label: "Request staff" };
const apply: PageLink = { href: "/job-seekers", label: "Job seekers" };

export const pages: InfoPage[] = [
  {
    slug: "leeds-staffing-agency",
    path: "/locations/leeds-staffing-agency",
    kind: "location",
    title: "Leeds Staffing Agency | Stalwyn Workforce",
    description:
      "Stalwyn Workforce is based at Limewood Approach, Seacroft, Leeds LS14 1NG. Send the site postcode for Leeds or any other UK location.",
    h1: "Staffing from our Leeds base",
    summary:
      "Stalwyn Workforce is based at Limewood Approach, Seacroft, Leeds LS14 1NG. Regional pages describe the kinds of sites elsewhere. They are not offices. A Leeds site is briefed the same way as any other UK site: duties, postcode, headcount and shifts.",
    sections: [
      {
        heading: "What “Leeds” changes, and what it does not",
        paragraphs: [
          "The office address is in Leeds. That does not create a separate service, a different price, or a private list of Leeds vacancies. Employers in Leeds use the same enquiry as employers elsewhere.",
          "Put the site town or postcode on the brief. LS postcodes are useful when the site is in Leeds. A Leeds office address is not a substitute for the postcode of the site where people will work.",
        ],
      },
      {
        heading: "Sites outside Leeds",
        paragraphs: [
          "We consider sites across the United Kingdom. The limit is whether someone suitable can reach that location for the shifts you named. We do not claim an office, a branch, or a standing team in London, Manchester, or any other city.",
          "Regional pages describe London and the South East, the Midlands, the North West, Yorkshire and the North East, Scotland, and Wales and the South West. None of those pages is an office. If you only know the city, still send the postcode when you have it. City-wide copy would not tell us which gate, yard or reception the shift uses.",
        ],
      },
      {
        heading: "How to reach the team",
        paragraphs: [
          "Phone +44 7879 450212 or email info@stalwynworkforce.com. An enquiry is still best made on the form, because that is where duties, headcount and dates stay in one place.",
          "Candidates who want work in Leeds should put Leeds, or the postcodes they can travel to, on the application. We match that to live briefs. We do not list open jobs by neighbourhood.",
        ],
      },
    ],
    related: [
      { href: "/locations", label: "Regional hubs" },
      { href: "/services/temporary-staffing", label: "Temporary staffing" },
      { href: "/sectors/3pl-warehousing", label: "3PL and warehousing" },
      { href: "/insights/what-to-include-in-a-staffing-brief", label: "What to include in a brief" },
      findStaff,
      apply,
    ],
  },
  {
    slug: "how-temporary-staffing-works-in-the-uk",
    path: "/insights/how-temporary-staffing-works-in-the-uk",
    kind: "insight",
    title: "How Temporary Staffing Works in the UK | Stalwyn Workforce",
    description:
      "How Stalwyn handles temporary, seasonal, permanent and ad hoc cover in the UK. What the brief must include, and what we do not promise.",
    h1: "How temporary staffing works here",
    summary:
      "An employer sends the duties, the site and the dates. A candidate sends where they can work and when they can start. We see which live briefs fit. This page is that process, not a general essay about the UK labour market.",
    sections: [
      {
        heading: "Four different requests",
        paragraphs: [
          "Temporary staffing is a planned assignment with a start date. Seasonal staffing is a peak you can already date. Ad hoc cover is a named shift or an absence that cannot wait. Permanent recruitment is a hire you want to keep, with a shortlist and interviews.",
          "Using the wrong one wastes the brief. A month of dated venue calls is not a series of emergencies. A permanent vacancy is not a temporary booking that never ends.",
        ],
      },
      {
        heading: "What happens after you enquire",
        paragraphs: [
          "Full name, company and work email are required. Industry, staffing solution, roles, headcount, location, timeframe and other requirements can be added when you know them. Flagged duties are reviewed before anyone is proposed. Ad hoc cover can be lined up once the duties, site and headcount are known. Temporary, seasonal and permanent work follow the start date on the brief.",
          "We do not publish a turnaround in hours. The site, the licence and the duties decide whether a match is possible.",
        ],
      },
      {
        heading: "What this site does not do",
        paragraphs: [
          "There is no job board and no invented list of live vacancies. Candidates apply with their location, the area of work, the type of work, their availability and a resume.",
        ],
      },
    ],
    related: [
      { href: "/services/temporary-staffing", label: "Temporary staffing" },
      { href: "/services/ad-hoc", label: "Ad hoc" },
      { href: "/insights/agency-worker-regulations", label: "Agency worker regulations" },
      findStaff,
      apply,
    ],
  },
  {
    slug: "what-to-include-in-a-staffing-brief",
    path: "/insights/what-to-include-in-a-staffing-brief",
    kind: "insight",
    title: "What to Include in a Staffing Brief | Stalwyn Workforce",
    description:
      "What UK employers should put in a Stalwyn staffing brief: duties, site postcode, headcount, shifts, start date, licences and flagged tasks.",
    h1: "What to include in a staffing brief",
    summary:
      "A brief is the list of duties and the practical facts of the site. It is the document we match against. Titles, headcount guesses and “ASAP” are not a brief.",
    sections: [
      {
        heading: "The facts the form asks for",
        paragraphs: [
          "Full name, company name and work email are required. Telephone, industry, staffing solution, roles, number of staff, work location, timeframe and additional requirements are optional. A precise brief is still easier to match.",
          "In the additional requirements, write the tasks, the equipment or licences, and the shifts. “Help in the warehouse” does not say goods-in, pick, pack or dispatch, and it does not say nights.",
        ],
      },
      {
        heading: "Tick the duties that need a closer look",
        paragraphs: [
          "The form asks whether the role includes HGV driving, food or drink production, packing or labelling, cleaning food-production lines or equipment, event security, searches or refusing entry, or personal care. Select any that apply.",
          "Flagging those duties tells us to review the brief before treating it as ordinary cover.",
        ],
      },
      {
        heading: "Choose the service on purpose",
        paragraphs: [
          "Seasonal, if you can date the peak. Temporary, if the assignment is planned but is not that peak. Ad hoc, if it is a named shift. Permanent, if you want a hire to keep. The industry list is there so the duties sit in the right kind of site.",
        ],
      },
    ],
    related: [
      { href: "/services/temporary-staffing", label: "Temporary staffing" },
      { href: "/sectors", label: "Industries we staff" },
      { href: "/insights/planning-cover-for-a-seasonal-peak", label: "Planning a seasonal peak" },
      findStaff,
    ],
  },
  {
    slug: "applying-for-agency-work",
    path: "/insights/applying-for-agency-work",
    kind: "insight",
    title: "Applying for Work with Stalwyn Workforce",
    description:
      "How to apply to Stalwyn Workforce: where you can work, the work you want, when you can start, and a resume in any file type. No public job list.",
    h1: "Applying for work",
    summary:
      "The application tells us where you can work, what kind of work you want and when you can start, and it includes your resume. We compare that with briefs employers have already sent. We do not post vacancies on this website.",
    sections: [
      {
        heading: "What to send",
        paragraphs: [
          "Your name, email and a resume are required. Any file type is accepted for the resume, up to 10 MB, including a PDF, a Word document or a photo of a CV. Say where you can travel, the area of work, and whether you want temporary or seasonal work, a permanent role, ad hoc shifts, or you are open to any. Availability should be specific, such as weekdays or an immediate start.",
          "Experience and qualifications are optional, but a licence or a task you have actually done is more useful than a general paragraph. Phone is optional.",
        ],
      },
      {
        heading: "Match the work we take",
        paragraphs: [
          "The areas are light industrial, HGV and transport, third-party logistics, administration, non-clinical healthcare, clinical care, cleaning, and events and venues.",
          "Event security, food-production work and HGV driving are duties employers must flag. If that is your work, say so plainly in the experience field. Do not describe it as general labour.",
        ],
      },
      {
        heading: "Where you can travel",
        paragraphs: [
          "Name a town, a city or the postcodes you can reach. “Anywhere in the UK” does not help us check a shift that starts at a particular gate. Leeds is our base, not a promise of work in every Leeds postcode.",
        ],
      },
    ],
    related: [
      { href: "/services/temporary-staffing", label: "Temporary staffing" },
      { href: "/locations/leeds-staffing-agency", label: "Leeds base" },
      { href: "/insights/agency-worker-regulations", label: "Agency worker regulations" },
      apply,
    ],
  },
  {
    slug: "planning-cover-for-a-seasonal-peak",
    path: "/insights/planning-cover-for-a-seasonal-peak",
    kind: "insight",
    title: "Planning Staff for a Seasonal Peak | Stalwyn Workforce",
    description:
      "How UK employers should brief a seasonal peak: dates, duties, shifts, headcount and site postcode, before the busy period starts.",
    h1: "Planning cover for a seasonal peak",
    summary:
      "A peak can be staffed properly when you can already name the dates. This guide is for that plan. It is not a way to describe last night’s absence.",
    sections: [
      {
        heading: "Start from your calendar",
        paragraphs: [
          "Write the first shift and the last shift, and say whether headcount is flat or steps up. A venue fixture list, a production run and a fulfilment window are all valid. A guess that “it gets busy in summer” is not.",
          "Send one brief for the window. Separate ad hoc enquiries for dates you already know make the headcount harder to plan.",
        ],
      },
      {
        heading: "Duties stay specific when volume rises",
        paragraphs: [
          "Extra people do not make the task vaguer. If the peak is dispatch until a cut-off, say so. If it is event set-up and welcome, say so. If food packing is involved, flag it.",
          "Include the site postcode and the shift times. A peak spread across two sites is two briefs, because the people who can reach each site are not the same.",
        ],
      },
      {
        heading: "When the plan changes",
        paragraphs: [
          "If the volume, the site or the start date moves, tell the same team. The original brief is the baseline. A permanent hire discovered during the peak is a different service and needs its own duties.",
        ],
      },
    ],
    related: [
      { href: "/services/temporary-staffing", label: "Temporary staffing" },
      { href: "/sectors/event-venues", label: "Event venues" },
      { href: "/sectors/3pl-warehousing", label: "3PL and warehousing" },
      findStaff,
    ],
  },
  {
    slug: "agency-worker-regulations",
    path: "/insights/agency-worker-regulations",
    kind: "insight",
    title: "Agency Worker Regulations, in Brief | Stalwyn Workforce",
    description:
      "A plain summary of Great Britain’s Agency Workers Regulations 2010: day-one rights and equal treatment after 12 weeks. Not legal advice.",
    h1: "Agency worker regulations, in brief",
    summary:
      "This is a short explanation of rules that already exist. It is not legal advice, and it does not describe an internal Stalwyn policy beyond the briefs we ask employers to send.",
    sections: [
      {
        heading: "Great Britain and Northern Ireland",
        paragraphs: [
          "In Great Britain, agency workers supplied to a hirer are covered by the Agency Workers Regulations 2010. Northern Ireland has its own regulations. Do not assume the wording is identical. Official guidance for Great Britain is published on GOV.UK.",
          "From the start of an assignment, an agency worker is entitled to the same access to collective facilities, such as a canteen, and the same information about vacancies as a comparable worker hired directly.",
        ],
      },
      {
        heading: "After 12 weeks",
        paragraphs: [
          "After 12 weeks in the same role with the same hirer, equal treatment applies to basic pay and other basic working and employment conditions. The 12 weeks can pause or reset in particular cases. A contract that used to opt out of equal treatment on pay, sometimes called the Swedish derogation, no longer removes that right.",
          "Count the weeks from the facts of the assignment. A clear brief, with the role, the site and the expected length, is what makes that assignment identifiable. It is not a substitute for advice on a particular contract.",
        ],
      },
      {
        heading: "What to read next",
        paragraphs: [
          "Use the official guidance rather than a recruiter’s paraphrase when you need a decision. GOV.UK explains agency workers’ rights, including the 12-week qualifying period.",
        ],
      },
    ],
    related: [
      { href: "https://www.gov.uk/agency-workers-your-rights", label: "GOV.UK: agency workers’ rights" },
      { href: "/insights/how-temporary-staffing-works-in-the-uk", label: "How temporary staffing works" },
      { href: "/insights/what-to-include-in-a-staffing-brief", label: "What to include in a brief" },
      findStaff,
    ],
  },
];

export function pagesByKind(kind: PageKind) {
  return pages.filter((page) => page.kind === kind);
}

export function pageBySlug(kind: PageKind, slug: string) {
  return pages.find((page) => page.kind === kind && page.slug === slug);
}

export function pageMetadata(page: InfoPage): Metadata {
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: {
      title: page.title,
      description: page.description,
      url: page.path,
      locale: "en_GB",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
    },
  };
}

export function serviceCard(id: string): { href: string; extra?: PageLink } | undefined {
  if (id === "service-temp-to-perm" || id === "service-temporary" || id === "temporary-staffing") {
    return { href: "/services/temporary-staffing" };
  }
  if (id === "service-seasonal" || id === "seasonal-staffing") return { href: "/services/seasonal-staffing" };
  if (id === "service-permanent") return { href: "/services/permanent-hires" };
  if (id === "service-ad-hoc") return { href: "/services/ad-hoc" };
  return undefined;
}

const industryHrefs: Record<string, string> = {
  "Trucking & Transport": "/sectors/hgv-driving-logistics",
  "Third-Party Logistics (3PL)": "/sectors/3pl-warehousing",
  "Non-Clinical Assignments": "/sectors/non-clinical-healthcare",
  "Clinical Care": "/healthcare-recruitment",
  "Events & Venues": "/sectors/event-venues",
};

export function industryHref(title: string) {
  return industryHrefs[title];
}
