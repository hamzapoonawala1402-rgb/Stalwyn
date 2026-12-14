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
  section?: "more";
};

export type SelectField = {
  kind: "select";
  name: string;
  label: string;
  required?: boolean;
  placeholder: string;
  options: string[];
  section?: "more";
};

export type TextareaField = {
  kind: "textarea";
  name: string;
  label: string;
  required?: boolean;
  maxLength?: number;
  rows?: number;
  hint?: string;
  section?: "more";
};

export type ChecksField = {
  kind: "checks";
  name: string;
  legend: string;
  hint: string;
  options: string[];
  section?: "more";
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
  title: "UK Staffing and Recruitment Agency | Stalwyn Workforce",
  description:
    "Stalwyn Workforce supplies temporary, seasonal, permanent and ad hoc staff for UK employers, and takes applications from people looking for work.",
  shortDescription:
    "Temporary, seasonal, permanent and ad hoc UK staffing for employers, and applications for people looking for work.",
};

export const contact = {
  streetAddress: "Limewood Approach",
  addressLocality: "Seacroft",
  addressRegion: "Leeds",
  postalCode: "LS14 1NG",
  addressCountry: "GB",
  addressCountryName: "United Kingdom",
  display: "Limewood Approach, Seacroft, Leeds LS14 1NG, United Kingdom",
  telephone: "+447879450212",
  telephoneDisplay: "+44 7879 450212",
};

export const solutionNav = [
  { href: "/services", label: "Overview" },
  { href: "/services/temporary-seasonal-staffing", label: "Temporary staffing" },
  { href: "/services/permanent-recruitment", label: "Permanent recruitment" },
  { href: "/services/ad-hoc-emergency-cover", label: "Ad hoc staffing" },
] as const;

export const industryNav = [
  {
    title: "Industrial & logistics",
    links: [
      { href: "/sectors/3pl-warehousing", label: "Warehousing & 3PL" },
      { href: "/sectors/hgv-driving-logistics", label: "Transport & driving" },
      { href: "/sectors/construction-labour", label: "Construction" },
    ],
  },
  {
    title: "Business & facilities",
    links: [
      { href: "/sectors/event-venues", label: "Events & hospitality" },
      { href: "/sectors/stadium-staffing", label: "Stadium staffing" },
    ],
  },
  {
    title: "Healthcare",
    links: [
      { href: "/sectors/non-clinical-healthcare", label: "Clinical healthcare" },
      { href: "/sectors/non-clinical-healthcare", label: "Non-clinical healthcare" },
      { href: "/healthcare-recruitment", label: "Hospitals in England" },
    ],
  },
] as const;

export const hero = {
  positioning: "Staffing and recruitment for UK businesses",
  title: "Staffing built around your business.",
  summary:
    "From a single shift to an ongoing workforce requirement, we tailor our staffing solutions to the way your business operates.",
  primary: { href: "/request-staff", label: "Request staff" },
  secondary: { href: "/services", label: "Explore our solutions" },
};

export const services = [
  {
    id: "service-temporary",
    title: "Temporary & Seasonal Staffing",
    summary:
      "Planned cover for peak periods, short projects and known absences, with duties and shift times agreed before people start.",
  },
  {
    id: "service-permanent",
    title: "Permanent Recruitment",
    summary:
      "Search, shortlisting and interview coordination for hires you want to keep, judged against the duties and experience the role needs.",
  },
  {
    id: "service-ad-hoc",
    title: "Ad Hoc Staffing",
    summary:
      "Cover for a named shift, an unexpected absence or a gap that cannot wait for a full recruitment process.",
  },
] as const;

export const difference = {
  title: "How we work",
  points: [
    {
      title: "Direct communication",
      summary: "You speak with the team handling your requirement, from the first conversation through to the people on site.",
    },
    {
      title: "Tailored staffing solutions",
      summary: "Temporary, permanent and ad hoc cover shaped around your roles, your shifts and your sites.",
    },
    {
      title: "Flexible workforce support",
      summary: "From one shift to an ongoing requirement, the plan can change when your operation does.",
    },
  ],
};

export const industries = [
  {
    title: "Light Industrial",
    summary: "Production, assembly, picking and packing.",
  },
  {
    title: "Trucking & Transport",
    summary: "HGV driving and transport-yard operations.",
  },
  {
    title: "Third-Party Logistics (3PL)",
    summary: "Goods-in, inventory, fulfilment and dispatch.",
  },
  {
    title: "Administrative Roles",
    summary: "Reception, office support and data entry.",
  },
  {
    title: "Non-Clinical Assignments",
    summary:
      "Hospital porters, domestic teams, ward hosts, medical reception and other non-clinical healthcare support.",
  },
  {
    title: "Clinical Care",
    summary: "Clinical care staffing for hospitals and care settings.",
  },
  {
    title: "Cleaning Staff",
    summary: "Commercial, facilities and site cleaning.",
  },
  {
    title: "Events & Venues",
    summary:
      "Set-up, guest welcome and floor support for event companies, sports grounds and concert venues.",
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
  title: "Your next hire starts here.",
  intro: "Tell us a little about your business. We'll take it from there.",
  support:
    "You deal directly with the team handling your requirement. We tailor the cover to the way your business operates, and we stay with it as the work changes.",
  form: {
    id: "employer-form",
    filename: "stalwyn-staffing-enquiry",
    delivery: "email",
    note: "This enquiry is emailed to info@stalwynworkforce.com. A confirmation appears here only after it has been sent.",
    submitLabel: "Send enquiry",
    sentStatus: "Enquiry sent. It is on its way to info@stalwynworkforce.com.",
    sendError: "We couldn't send that enquiry. Please try again in a moment.",
    fields: [
      {
        kind: "text",
        name: "Contact name",
        label: "Full name",
        required: true,
        autoComplete: "name",
        maxLength: 100,
      },
      {
        kind: "text",
        name: "Company name",
        label: "Company name",
        required: true,
        autoComplete: "organization",
        maxLength: 120,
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
        label: "Telephone",
        autoComplete: "tel",
        maxLength: 35,
      },
      {
        kind: "textarea",
        name: "Staff duties",
        label: "General staffing requirements",
        required: true,
        maxLength: 2000,
        rows: 4,
        hint: "Roles, shifts, the site, or anything else that would help us prepare.",
      },
      {
        kind: "select",
        name: "Staffing service",
        label: "Staffing service",
        required: true,
        placeholder: "Select a service",
        options: services.map((service) => service.title),
        section: "more",
      },
      {
        kind: "select",
        name: "Industry",
        label: "Industry",
        required: true,
        placeholder: "Select an area",
        options: industryOptions,
        section: "more",
      },
      {
        kind: "text",
        name: "Site town or postcode",
        label: "Site town or postcode",
        required: true,
        maxLength: 90,
        section: "more",
      },
      {
        kind: "number",
        name: "Number of people needed",
        label: "Number of people needed",
        required: true,
        min: 1,
        max: 10000,
        section: "more",
      },
      {
        kind: "date",
        name: "Preferred start date",
        label: "Preferred start date (optional)",
        section: "more",
      },
      {
        kind: "checks",
        name: "Duties to review",
        legend: "Do any of these duties apply?",
        hint: "Select any that are part of the role. These need a closer look before we propose people.",
        options: dutyOptions,
        section: "more",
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
  intro:
    "Tell us the work you want, where you can travel and when you can start. We use this to see which live briefs fit.",
  form: {
    id: "candidate-form",
    filename: "stalwyn-candidate-application",
    delivery: "email",
    note: "Submitting emails this application to info@stalwynworkforce.com.",
    submitLabel: "Send application",
    sentStatus: "Application sent. It is on its way to info@stalwynworkforce.com.",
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
      { href: "/services/temporary-seasonal-staffing", label: "Temporary and seasonal staffing" },
      " for planned cover and dated peaks, ",
      { href: "/services/permanent-recruitment", label: "permanent recruitment" },
      " for hires you want to keep, and ",
      { href: "/services/ad-hoc-emergency-cover", label: "ad hoc cover" },
      " for a named shift or a short-notice gap.",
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
      { href: "/request-staff", label: "employer enquiry form" },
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
      { href: "/job-seekers", label: "candidate application" },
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
        email: "info@stalwynworkforce.com",
        telephone: contact.telephone,
        address: {
          "@type": "PostalAddress",
          streetAddress: contact.streetAddress,
          addressLocality: contact.addressLocality,
          addressRegion: contact.addressRegion,
          postalCode: contact.postalCode,
          addressCountry: contact.addressCountry,
        },
        logo: `${origin}/brand/mark.svg`,
        image: `${origin}/images/stalwyn/warehousing-logistics.webp`,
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
  "service-temporary": "/services/temporary-seasonal-staffing",
  "service-permanent": "/services/permanent-recruitment",
  "service-ad-hoc": "/services/ad-hoc-emergency-cover",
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
