export type RichPart = string | { href: string; label: string };

export type TextField = {
  kind: "text" | "email" | "tel" | "number" | "date";
  name: string;
  label: string;
  required?: boolean;
  autoComplete?: string;
  maxLength?: number;
  min?: number;
  max?: number;
  placeholder?: string;
};

export type SelectField = {
  kind: "select";
  name: string;
  label: string;
  required?: boolean;
  placeholder: string;
  options: string[];
};

export type TextareaField = {
  kind: "textarea";
  name: string;
  label: string;
  required?: boolean;
  maxLength?: number;
  rows?: number;
  hint?: string;
};

export type ChecksField = {
  kind: "checks";
  name: string;
  legend: string;
  hint: string;
  options: string[];
};

export type FormField = TextField | SelectField | TextareaField | ChecksField;

export type DraftFormContent = {
  id: string;
  filename: string;
  note: string;
  submitLabel: string;
  fields: FormField[];
  /** Posts the form to the server, which emails the submission. */
  delivery?: "email";
  sentStatus?: string;
  sendError?: string;
};

export const site = {
  name: "Stalwyn Workforce",
  title: "UK Staffing Agency | Stalwyn Workforce",
  description:
    "Ad hoc cover, temp to perm and permanent hires for UK employers, plus applications from people looking for work.",
  shortDescription:
    "Ad hoc cover, temp to perm and permanent hires for UK employers.",
};

export const contact = {
  streetAddress: "Limewood Approach",
  addressLocality: "Leeds",
  postalCode: "LS14 1G",
  addressCountry: "GB",
  telephone: "+447879450212",
  telephoneDisplay: "+44 7879 450212",
  email: "info@stalwynworkforce.com",
  emailDisplay: "Info@stalwynworkforce.com",
};

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/sectors", label: "Industries" },
  { href: "/employers", label: "Employers" },
  { href: "/work-for-us", label: "Work for us" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const hero = {
  title: "Staffing for UK businesses",
  summary:
    "Ad hoc cover, temp to perm and permanent hires. Tell us the role and the site, or apply if you are looking for work.",
  primary: { href: "#employers", label: "Find staff" },
  secondary: { href: "#jobseekers", label: "Work for us" },
};

export const enquireCta = {
  primary: { href: "/employers", label: "Send an enquiry" },
  secondary: { href: "/work-for-us", label: "Work for us" },
} as const;

export const services = [
  {
    id: "service-ad-hoc",
    title: "Ad hoc",
    summary: "Cover for a named shift or an absence that cannot wait.",
  },
  {
    id: "service-temp-to-perm",
    title: "Temp to perm",
    summary: "A temporary start, with the option to hire permanently.",
  },
  {
    id: "service-permanent",
    title: "Permanent hires",
    summary: "Search and shortlisting for roles you want to keep.",
  },
] as const;

export const difference = {
  title: "A dedicated staffing team",
  summary:
    "You work with the same small team. We agree the duties, shifts and headcount, then change the plan if the brief moves.",
};

export const industries = [
  {
    title: "Light Industrial",
    summary: "Production, assembly, picking and packing.",
    detail:
      "Production lines, assembly benches, picking and packing. Name the task, the equipment and the shifts. A factory brief is not a warehouse brief, even when the company is the same.",
  },
  {
    title: "Trucking & Transport",
    summary: "HGV driving and transport-yard operations.",
    detail:
      "HGV driving and the work around the yard. The licence category and the site postcode belong on the brief. A planner and a driver are different requests.",
  },
  {
    title: "Third-Party Logistics (3PL)",
    summary: "Goods-in, inventory, fulfilment and dispatch.",
    detail:
      "Goods-in, storage, picking, packing, inventory and dispatch. Say which of those the shift includes. Two buildings do not share one brief.",
  },
  {
    title: "Administrative Roles",
    summary: "Reception, office support and data entry.",
    detail:
      "Reception, office support and data entry. Tell us the systems, the hours and whether the person covers a front desk or a back office.",
  },
  {
    title: "Non-Clinical Assignments",
    summary:
      "Hospital porters, domestic teams, ward hosts, medical reception and other non-clinical healthcare support.",
    detail:
      "Hospital porters, domestic teams, ward hosts, medical reception and other support that is not hands-on clinical care. Healthcare recruitment in England is briefed on its own page.",
  },
  {
    title: "Clinical Care",
    summary: "Clinical care staffing for hospitals and care settings.",
    detail:
      "Clinical care staffing for hospitals and care settings. The brief names the setting, the duties and any registration the post requires. We do not infer a qualification from a job title.",
  },
  {
    title: "Cleaning Staff",
    summary: "Commercial, facilities and site cleaning.",
    detail:
      "Commercial, facilities and site cleaning. Say whether the work is an office, a warehouse, a venue or a construction site, and whether it includes food-production areas.",
  },
  {
    title: "Events & Venues",
    summary:
      "Set-up, guest welcome and floor support for event companies, sports grounds and concert venues.",
    detail:
      "Set-up, guest welcome and floor support for event companies, sports grounds and concert venues. A fixture list you can already date is one brief, not a series of emergencies.",
  },
] as const;

export const industryOptions = [...industries.map((item) => item.title), "Other"];

export const roles = [
  {
    src: "/images/photo-events.webp",
    alt: "Venue staff setting up a queue in a stadium concourse",
    caption: "Event set-up, welcome and venue support",
    width: 1200,
    height: 800,
  },
  {
    src: "/images/photo-transport.webp",
    alt: "HGV driver beside a lorry in a transport yard",
    caption: "HGV driving and yard operations",
    width: 1200,
    height: 800,
  },
  {
    src: "/images/photo-office.webp",
    alt: "Reception professional taking a call at an office desk",
    caption: "Reception, admin and office support",
    width: 1200,
    height: 800,
  },
  {
    src: "/images/photo-cleaning.webp",
    alt: "Cleaning operative wiping a desk in a commercial office",
    caption: "Commercial and facilities cleaning",
    width: 1200,
    height: 800,
  },
] as const;

const dutyOptions = [
  "HGV driving",
  "Food or drink production, packing or labelling",
  "Cleaning food production lines or equipment",
  "Event security, searches or refusing entry",
  "Personal care",
];

export const employerEnquiry = {
  id: "employers",
  title: "Employer enquiry",
  intro: "Tell us the duties, the site and when you need people.",
  form: {
    id: "employer-form",
    filename: "stalwyn-staffing-enquiry",
    delivery: "email",
    note: "Submitting emails this enquiry to Info@stalwynworkforce.com.",
    submitLabel: "Send enquiry",
    sentStatus: "Enquiry sent. It is on its way to Info@stalwynworkforce.com.",
    sendError: "We couldn't send that enquiry. Please try again in a moment.",
    fields: [
      {
        kind: "text",
        name: "Company name",
        label: "Company name",
        required: true,
        autoComplete: "organization",
        maxLength: 120,
      },
      {
        kind: "text",
        name: "Contact name",
        label: "Contact name",
        required: true,
        autoComplete: "name",
        maxLength: 100,
      },
      {
        kind: "email",
        name: "Work email",
        label: "Work email",
        required: true,
        autoComplete: "email",
        maxLength: 150,
      },
      {
        kind: "tel",
        name: "Phone",
        label: "Phone (optional)",
        autoComplete: "tel",
        maxLength: 35,
      },
      {
        kind: "select",
        name: "Staffing service",
        label: "Staffing service",
        required: true,
        placeholder: "Select a service",
        options: services.map((service) => service.title),
      },
      {
        kind: "select",
        name: "Industry",
        label: "Industry",
        required: true,
        placeholder: "Select an area",
        options: industryOptions,
      },
      {
        kind: "text",
        name: "Site town or postcode",
        label: "Site town or postcode",
        required: true,
        maxLength: 90,
      },
      {
        kind: "number",
        name: "Number of people needed",
        label: "Number of people needed",
        required: true,
        min: 1,
        max: 10000,
      },
      {
        kind: "date",
        name: "Preferred start date",
        label: "Preferred start date (optional)",
      },
      {
        kind: "textarea",
        name: "Staff duties",
        label: "What will the staff actually be asked to do?",
        required: true,
        maxLength: 2000,
        rows: 4,
        hint: "Include day-to-day tasks, equipment or licences, and the shifts you need covered.",
      },
      {
        kind: "checks",
        name: "Duties to review",
        legend: "Do any of these duties apply?",
        hint: "Select any that are part of the role. These need a closer look before we propose people.",
        options: dutyOptions,
      },
    ],
  } satisfies DraftFormContent,
};

export const workTypes = [
  "Temporary or seasonal",
  "Permanent",
  "Ad hoc shifts",
  "Open to any",
];

export const candidateApplication = {
  id: "jobseekers",
  title: "Apply for work",
  intro: "Tell us the work you want, where you can travel and when you can start.",
  form: {
    id: "candidate-form",
    filename: "stalwyn-candidate-application",
    delivery: "email",
    note: "Submitting emails this application to Info@stalwynworkforce.com.",
    submitLabel: "Send application",
    sentStatus: "Application sent. It is on its way to Info@stalwynworkforce.com.",
    sendError: "We couldn't send that application. Please try again in a moment.",
    fields: [
      {
        kind: "text",
        name: "Full name",
        label: "Full name",
        required: true,
        autoComplete: "name",
        maxLength: 100,
      },
      {
        kind: "email",
        name: "Email",
        label: "Email",
        required: true,
        autoComplete: "email",
        maxLength: 150,
      },
      {
        kind: "tel",
        name: "Phone",
        label: "Phone (optional)",
        autoComplete: "tel",
        maxLength: 35,
      },
      {
        kind: "text",
        name: "Preferred work location",
        label: "Preferred work location",
        required: true,
        maxLength: 90,
      },
      {
        kind: "select",
        name: "Area of work",
        label: "Area of work",
        required: true,
        placeholder: "Select an area",
        options: industryOptions,
      },
      {
        kind: "select",
        name: "Type of work",
        label: "Type of work",
        required: true,
        placeholder: "Select a preference",
        options: workTypes,
      },
      {
        kind: "text",
        name: "Availability",
        label: "Availability",
        required: true,
        maxLength: 160,
        placeholder: "e.g. weekdays, immediately",
      },
      {
        kind: "textarea",
        name: "Relevant experience or qualifications",
        label: "Relevant experience or qualifications (optional)",
        maxLength: 2000,
        rows: 4,
      },
    ],
  } satisfies DraftFormContent,
};

export const faqs: { question: string; answer: RichPart[] }[] = [
  {
    question: "What types of staffing does Stalwyn offer?",
    answer: [
      { href: "/services/ad-hoc", label: "Ad hoc" },
      " for a named shift, ",
      { href: "/services/temp-to-perm", label: "temp to perm" },
      " for a temporary start that can become permanent, and ",
      { href: "/services/permanent-hires", label: "permanent hires" },
      " for roles you want to keep.",
    ],
  },
  {
    question: "Which roles can Stalwyn help fill?",
    answer: [
      "Sector pages cover ",
      { href: "/sectors/3pl-warehousing", label: "3PL and warehousing" },
      ", ",
      { href: "/sectors/hgv-driving-logistics", label: "HGV and commercial driving" },
      ", ",
      { href: "/sectors/construction-labour", label: "construction labour" },
      ", ",
      { href: "/sectors/event-venues", label: "event venues" },
      ", ",
      { href: "/sectors/stadium-staffing", label: "stadium and matchday staffing" },
      ", and ",
      { href: "/sectors/non-clinical-healthcare", label: "non-clinical and clinical healthcare" },
      ". ",
      { href: "/healthcare-recruitment", label: "Healthcare recruitment in England" },
      " is limited to hospitals in England. The ",
      { href: "/sectors", label: "sector list" },
      " links them. The enquiry form also lists light industrial, administration, cleaning, non-clinical assignments and clinical care.",
    ],
  },
  {
    question: "What should I include in a staffing enquiry?",
    answer: [
      "Use the ",
      { href: "/employers", label: "employer enquiry form" },
      " to set out the actual duties, site postcode, headcount, shift pattern and start date. The ",
      { href: "/insights/what-to-include-in-a-staffing-brief", label: "staffing brief guide" },
      " lists what to include.",
    ],
  },
  {
    question: "How quickly can cover start?",
    answer: [
      "Ad hoc shifts can be lined up once we have the duties, site and headcount. Temporary and permanent work follows the start date on your brief.",
    ],
  },
  {
    question: "Where do you place staff?",
    answer: [
      "Stalwyn Workforce is based in Leeds and considers sites across the United Kingdom. Include the town or postcode so we can confirm who can reach that location. The ",
      { href: "/locations/leeds-staffing-agency", label: "Leeds page" },
      " explains the office. ",
      { href: "/locations", label: "Regional hubs" },
      " describe the kinds of sites in each part of the UK. They are not branches.",
    ],
  },
  {
    question: "How do I apply for work?",
    answer: [
      "Use the ",
      { href: "/work-for-us", label: "candidate application" },
      ". The ",
      { href: "/insights/applying-for-agency-work", label: "application guide" },
      " explains what we ask for.",
    ],
  },
];

function plainText(parts: RichPart[]): string {
  return parts.map((part) => (typeof part === "string" ? part : part.label)).join("");
}

/**
 * Homepage structured data.
 * [PLACEHOLDER] company number — add a UK company number only after you supply one.
 */
export function buildJsonLd(origin: string) {
  const organizationId = `${origin}/#organization`;
  const websiteId = `${origin}/#website`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EmploymentAgency",
        "@id": organizationId,
        name: site.name,
        url: `${origin}/`,
        description: site.description,
        email: contact.email,
        telephone: contact.telephone,
        address: {
          "@type": "PostalAddress",
          streetAddress: contact.streetAddress,
          addressLocality: contact.addressLocality,
          postalCode: contact.postalCode,
          addressCountry: contact.addressCountry,
        },
        logo: `${origin}/brand/mark.svg`,
        image: `${origin}/images/warehouse.webp`,
        areaServed: { "@type": "Country", name: "United Kingdom" },
        knowsLanguage: "en-GB",
        makesOffer: [
          ...services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              "@id": `${origin}${servicePaths[service.id]}`,
              name: service.title,
              url: `${origin}${servicePaths[service.id]}`,
              description: service.summary,
              provider: { "@id": organizationId },
              areaServed: { "@type": "Country", name: "United Kingdom" },
            },
          })),
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${origin}/`,
        name: site.name,
        inLanguage: "en-GB",
        publisher: { "@id": organizationId },
      },
    ],
  };
}

const servicePaths: Record<(typeof services)[number]["id"], string> = {
  "service-ad-hoc": "/services/ad-hoc",
  "service-temp-to-perm": "/services/temp-to-perm",
  "service-permanent": "/services/permanent-hires",
};

/** FAQ structured data. Render this only on the homepage, where the questions are visible. */
export function faqJsonLd(origin: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${origin}/#faq`,
    url: `${origin}/#faq-title`,
    isPartOf: { "@id": `${origin}/#website` },
    inLanguage: "en-GB",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: plainText(item.answer),
      },
    })),
  };
}
