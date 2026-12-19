import { industryNav } from "./navigation";
import { orderedServices } from "./services";
import { formatByteSize, MAX_UPLOAD_BYTES } from "./upload";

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

export type HiddenField = {
  kind: "hidden";
  name: string;
  maxLength?: number;
};

export type FileField = {
  kind: "file";
  name: string;
  label: string;
  required?: boolean;
  /** Largest accepted file, in bytes. Defaults to the site upload limit. */
  maxBytes?: number;
  hint?: string;
};

export type FormField = TextField | SelectField | TextareaField | ChecksField | HiddenField | FileField;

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
  title: "UK Staffing and Recruitment | Stalwyn Workforce",
  description:
    "Temporary and seasonal staffing, permanent recruitment and ad hoc shift cover for UK businesses. You work directly with the Stalwyn team.",
  shortDescription:
    "Staffing and recruitment for UK businesses. Temporary, seasonal, permanent and ad hoc cover.",
};

export const contact = {
  streetAddress: "Limewood Approach, Seacroft",
  addressLocality: "Leeds",
  postalCode: "LS14 1NG",
  addressCountry: "GB",
  addressLine: "Limewood Approach, Seacroft, Leeds LS14 1NG, United Kingdom",
  telephone: "+447879450212",
  telephoneDisplay: "+44 7879 450212",
  email: "info@stalwynworkforce.com",
  emailDisplay: "Info@stalwynworkforce.com",
};

export const hero = {
  title: "Staffing for UK businesses",
  summary: "Temporary cover, permanent hires and named shifts.",
  primary: { href: "/request-staff", label: "Request staff" },
  secondary: { href: "/job-seekers", label: "Job seekers" },
};

export const enquireCta = {
  primary: { href: "/request-staff", label: "Request staff" },
  secondary: { href: "/job-seekers", label: "Job seekers" },
} as const;

const staffingOptions = orderedServices().map((service) => service.formLabel);

export const enquiryIndustryOptions = [
  ...industryNav.filter((item) => item.href !== "/sectors").map((item) => item.label),
  "Other",
];

export const difference = {
  title: "Staffing built around your business",
  summary:
    "You work directly with the small Stalwyn team. We agree the roles, the shifts and the level of support, then adapt the plan when your requirements change.",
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

export const industryOptions = enquiryIndustryOptions;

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
  title: "Request staff",
  intro:
    "Tell us the roles, the site and when you need people. Full name, company and work email are required. The rest helps us prepare, and can be left blank.",
  form: {
    id: "employer-form",
    filename: "stalwyn-staffing-enquiry",
    delivery: "email",
    note: "Submitting emails this enquiry to Info@stalwynworkforce.com. You will only see a confirmation after it has been sent.",
    submitLabel: "Send enquiry",
    sentStatus: "Enquiry sent. It is on its way to Info@stalwynworkforce.com.",
    sendError: "We couldn't send that enquiry. Please try again in a moment.",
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
        name: "Telephone number",
        label: "Telephone number (optional)",
        autoComplete: "tel",
        maxLength: 35,
      },
      {
        kind: "select",
        name: "Industry",
        label: "Industry (optional)",
        placeholder: "Select an industry",
        options: enquiryIndustryOptions,
      },
      {
        kind: "select",
        name: "Staffing solution",
        label: "Staffing solution (optional)",
        placeholder: "Select a solution",
        options: staffingOptions,
      },
      {
        kind: "textarea",
        name: "Roles required",
        label: "Roles required (optional)",
        maxLength: 500,
        rows: 3,
      },
      {
        kind: "number",
        name: "Number of staff",
        label: "Number of staff (optional)",
        min: 1,
        max: 10000,
      },
      {
        kind: "text",
        name: "Work location",
        label: "Work location (optional)",
        maxLength: 90,
        placeholder: "Town or postcode",
      },
      {
        kind: "select",
        name: "Required timeframe",
        label: "Required timeframe (optional)",
        placeholder: "Select a timeframe",
        options: [
          "As soon as you can",
          "Within a week",
          "Within a month",
          "On a date I will describe",
          "A season I can already date",
          "Not yet sure",
        ],
      },
      {
        kind: "textarea",
        name: "Additional requirements",
        label: "Additional requirements (optional)",
        maxLength: 2000,
        rows: 4,
        hint: "Duties, shift times, licences or anything else the team should know.",
      },
      {
        kind: "checks",
        name: "Duties to review",
        legend: "Do any of these duties apply?",
        hint: "Optional. Select any that are part of the role. These need a closer look before we propose people.",
        options: dutyOptions,
      },
      {
        kind: "hidden",
        name: "Source page",
        maxLength: 80,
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
    "Tell us the work you want, where you can travel and when you can start. Attach your resume. Any file type is fine.",
  form: {
    id: "candidate-form",
    filename: "stalwyn-candidate-application",
    delivery: "email",
    note: "Submitting emails this application, with your resume attached, to Info@stalwynworkforce.com.",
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
      {
        kind: "file",
        name: "Resume",
        label: "Resume",
        required: true,
        maxBytes: MAX_UPLOAD_BYTES,
        hint: `Any file type, up to ${formatByteSize(MAX_UPLOAD_BYTES)}.`,
      },
    ],
  } satisfies DraftFormContent,
};

export const faqs: { question: string; answer: RichPart[] }[] = [
  {
    question: "What types of staffing does Stalwyn offer?",
    answer: [
      { href: "/services/temporary-staffing", label: "Temporary staffing" },
      " for planned cover, ",
      { href: "/services/seasonal-staffing", label: "seasonal staffing" },
      " for a peak you can date, ",
      { href: "/services/permanent-hires", label: "permanent recruitment" },
      " for hires you want to keep, and ",
      { href: "/services/ad-hoc", label: "ad hoc staffing" },
      " for a named shift.",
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
      { href: "/sectors/non-clinical-healthcare", label: "non-clinical healthcare" },
      ", ",
      { href: "/sectors/clinical-healthcare", label: "clinical healthcare" },
      ", ",
      { href: "/sectors/manufacturing-industrial", label: "manufacturing" },
      ", ",
      { href: "/sectors/facilities-cleaning", label: "facilities and cleaning" },
      ", and ",
      { href: "/sectors/office-administration", label: "office and administration" },
      ". ",
      { href: "/healthcare-recruitment", label: "Healthcare recruitment in England" },
      " is limited to hospitals in England. The ",
      { href: "/sectors", label: "industry list" },
      " links them.",
    ],
  },
  {
    question: "What should I include in a staffing enquiry?",
    answer: [
      "Use the ",
      { href: "/request-staff", label: "request staff form" },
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
      { href: "/job-seekers", label: "job seeker application" },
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
        makesOffer: orderedServices().map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            "@id": `${origin}${service.path}#service`,
            name: service.h1,
            url: `${origin}${service.path}`,
            description: service.cardSummary,
            provider: { "@id": organizationId },
            areaServed: { "@type": "Country", name: "United Kingdom" },
          },
        })),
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

/** FAQ structured data. Render this only on the staffing solutions page, where the questions are visible. */
export function faqJsonLd(origin: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${origin}/services#faq`,
    url: `${origin}/services#faq-title`,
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
