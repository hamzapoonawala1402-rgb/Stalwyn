import type { Sector } from "./sectors";

const recMembership =
  "Recruitment & Employment Confederation membership: [PLACEHOLDER]. This is not stated as held.";

/**
 * Industries that were previously collapsed into the overview.
 * Each page is a distinct brief. Do not describe one as a client site.
 */
export const additionalSectors: Sector[] = [
  {
    slug: "manufacturing-industrial",
    path: "/sectors/manufacturing-industrial",
    navLabel: "Manufacturing & industrial",
    h1: "Manufacturing and industrial staffing",
    metaTitle: "Manufacturing Staff UK | Stalwyn Workforce",
    metaDescription:
      "Production and assembly staffing for UK manufacturers. Duties, shifts and the site postcode are agreed before anyone starts.",
    cardSummary: "Production lines, assembly and packing on a factory brief.",
    summary:
      "Staff for production and assembly in UK factories and industrial units. The work is the line, the bench or the packing point the brief names. A warehouse that only picks and dispatches is a different page. Driving finished goods away is a different brief again.",
    solutions: [
      {
        title: "Production lines",
        detail:
          "Name the task on the line, the shift, the headcount and the site postcode. Two factories do not share a layout, even when the company is the same. A request for industrial staff, with no tasks, is not a brief.",
      },
      {
        title: "Assembly",
        detail:
          "Bench or cell assembly, as the site actually does it. Say what is built, what tools are used, and whether the person follows a drawing, a sample or a screen.",
      },
      {
        title: "Line packing",
        detail:
          "Packing at the end of a production line is not warehouse order-picking. Say the pack size and whether food or drink is involved. Food or drink packing or labelling is reviewed before anyone is proposed.",
      },
      {
        title: "A dated production peak",
        detail:
          "A run you can already date, where headcount steps up and down, is seasonal staffing. A steady assignment with an end date is temporary staffing. One missed shift is ad hoc cover.",
      },
    ],
    roles: [
      {
        title: "Production operatives",
        detail:
          "The tasks on the line you list: feed, check, pack or move work to the next point. The brief says which of those the shift includes.",
      },
      {
        title: "Assembly operatives",
        detail:
          "Build to the method the site uses. We do not assume a trade ticket from the job title. If a card or a machine ticket is required, name it.",
      },
      {
        title: "Packing operatives",
        detail:
          "Pack to the line method, not to a warehouse system, unless the brief says the person also works in the warehouse.",
      },
      {
        title: "Machine minders",
        detail:
          "Only when the brief names the machine and the training your site accepts. Stalwyn does not train operators and does not claim to be an accredited training centre.",
      },
    ],
    checks: [
      {
        title: "Right to work",
        detail: "Right to work in the UK is checked before a person starts.",
      },
      {
        title: "Site induction and tickets",
        detail:
          "Your induction still applies on the first shift. Where the role needs a specific ticket, we ask for the record your site accepts. We do not issue it.",
      },
      {
        title: "Food production",
        detail:
          "Food or drink production, packing, labelling, or cleaning food-production lines, is flagged on the enquiry. It is not filled from a general factory request.",
      },
      {
        title: "Memberships not confirmed",
        detail: recMembership,
      },
    ],
    relatedNote:
      "Warehouse picking and construction labour are briefed on their own pages. They are not a production line.",
    related: ["3pl-warehousing", "construction-labour"],
    faqs: [
      {
        question: "Is factory work the same as warehouse work?",
        answer:
          "No. This page is production and assembly. Goods-in, storage, order picking and dispatch are on the warehousing and logistics page. Say which building the shift is actually in.",
      },
      {
        question: "Can you cover a production peak we have already dated?",
        answer:
          "Yes. Send the dates, the tasks, the shifts, the headcount and the postcode as one seasonal brief. Stalwyn does not assume when your peak falls.",
      },
      {
        question: "Do you supply skilled trades from a job title?",
        answer:
          "No. We do not infer a qualification from a title. If the role needs a ticket, a machine type or a particular experience, write that in the brief.",
      },
      {
        question: "Which factories can you cover?",
        answer:
          "Name the site postcode. Stalwyn Workforce is based in Leeds and considers manufacturing sites across the United Kingdom. We do not claim a branch in every town.",
      },
    ],
    image: {
      src: "/images/industry-industrial.jpg",
      alt: "Production operatives assembling parts on a factory bench",
      width: 1280,
      height: 720,
    },
  },
  {
    slug: "facilities-cleaning",
    path: "/sectors/facilities-cleaning",
    navLabel: "Facilities & cleaning",
    h1: "Facilities and cleaning staffing",
    metaTitle: "Facilities & Cleaning Staff | Stalwyn Workforce",
    metaDescription:
      "Commercial, facilities and site cleaning for UK employers. The building, the specification and the shifts are agreed first.",
    cardSummary: "Commercial, facilities and site cleaning, outside healthcare domestics.",
    summary:
      "Cleaning and facilities staff for offices, industrial sites and other commercial buildings. The brief names the areas, the frequency and the shifts. Hospital domestic work is not this page. Food-production cleaning is reviewed before anyone is proposed.",
    solutions: [
      {
        title: "Offices and commercial buildings",
        detail:
          "Desks, washrooms, kitchens and circulation, to the specification you give. Say whether the work is during the day, in the evening, or both, and which floors are in scope.",
      },
      {
        title: "Industrial and site cleaning",
        detail:
          "A factory, a warehouse or a construction welfare area, as the brief describes it. This is not production-line work and it is not warehouse picking. Name the areas and any induction the site requires.",
      },
      {
        title: "A regular contract of shifts",
        detail:
          "A repeating pattern you can date is temporary staffing, or seasonal staffing if the volume rises and falls. One missed clean is ad hoc cover.",
      },
      {
        title: "What this page does not cover",
        detail:
          "Ward and department cleaning inside a hospital is non-clinical healthcare. Cleaning food-production lines or equipment is flagged on the enquiry and reviewed before it is treated as ordinary cover.",
      },
    ],
    roles: [
      {
        title: "Commercial cleaners",
        detail:
          "The areas and the method you specify. Products are the ones the site provides, unless the brief says otherwise.",
      },
      {
        title: "Facilities operatives",
        detail:
          "The extra duties you list, such as replenishing washrooms or a simple lock-up. Security, and any refusal of entry, is not included unless you flag it.",
      },
      {
        title: "Site cleaners",
        detail:
          "Welfare and site cleaning on a construction or industrial postcode. The card your induction accepts belongs in the brief if the site requires one.",
      },
      {
        title: "Supervisors",
        detail:
          "A cleaning supervisor you want to keep is permanent recruitment. Say what they supervise and the shifts. The title is not the duty list.",
      },
    ],
    checks: [
      {
        title: "Right to work",
        detail: "Right to work in the UK is checked before a person starts.",
      },
      {
        title: "The site's own specification",
        detail:
          "We do not rewrite your cleaning specification and we do not claim an audit accreditation. The first shift still follows your induction.",
      },
      {
        title: "Food-production areas",
        detail:
          "Cleaning food-production lines or equipment is flagged. It is not booked as a general office clean.",
      },
      {
        title: "Memberships not confirmed",
        detail: recMembership,
      },
    ],
    relatedNote:
      "Hospital domestics and office administration are different briefs. A clean of an office is not a receptionist.",
    related: ["non-clinical-healthcare", "office-administration"],
    faqs: [
      {
        question: "Is this the same as hospital domestic work?",
        answer:
          "No. Domestic and hygiene teams inside a healthcare building are on the non-clinical healthcare page. This page is commercial, facilities and site cleaning.",
      },
      {
        question: "Can one team cover several buildings?",
        answer:
          "Only if the brief says so and the buildings are reachable on the same shift. Otherwise each postcode is its own brief.",
      },
      {
        question: "Do you supply cleaning products or equipment?",
        answer:
          "No. The brief should say what the site provides. Stalwyn supplies people against that specification. We do not claim a facilities-management accreditation.",
      },
      {
        question: "How do I brief a regular evening clean?",
        answer:
          "Send the days, the start and finish times, the areas and the postcode. If the pattern is already known, send it as one temporary brief rather than a series of same-day requests.",
      },
    ],
    image: {
      src: "/images/photo-cleaning.webp",
      alt: "Cleaning operative wiping a desk in a commercial office",
      width: 1200,
      height: 800,
    },
  },
  {
    slug: "office-administration",
    path: "/sectors/office-administration",
    navLabel: "Office & administration",
    h1: "Office and administration recruitment",
    metaTitle: "Office & Admin Recruitment | Stalwyn Workforce",
    metaDescription:
      "Reception, office support and data entry for UK employers. The desk, the systems and the hours are agreed in the brief.",
    cardSummary: "Reception, office support and data entry. Not medical reception.",
    summary:
      "Reception, office support and data entry for UK businesses. The brief says whether the person covers a front desk or a back office, which systems they use, and the hours. Medical reception in a hospital is a different page. We do not treat a job title as the duty list.",
    solutions: [
      {
        title: "Reception",
        detail:
          "Meeting visitors, taking calls and the desk duties you list. Say whether the desk is the only duty or one part of a wider admin day. A city name is not the building.",
      },
      {
        title: "Office support",
        detail:
          "The tasks the hour is actually spent on: post, documents, scheduling or covering a colleague. Write them down. “Admin” on its own is not a brief.",
      },
      {
        title: "Data entry",
        detail:
          "The system, the volume and the accuracy check you use. Say whether the work is temporary, a peak, or a hire you want to keep.",
      },
      {
        title: "Cover and permanent desks",
        detail:
          "A known absence is temporary staffing. One day that cannot wait is ad hoc cover. A receptionist or administrator you want on your books is permanent recruitment.",
      },
    ],
    roles: [
      {
        title: "Receptionists",
        detail:
          "The front desk you name: visitors, calls and the other duties in the brief. This is not event front of house and it is not a hospital desk.",
      },
      {
        title: "Office administrators",
        detail:
          "The back-office tasks you list. Include the software if it matters to the match.",
      },
      {
        title: "Data entry clerks",
        detail:
          "Input to the system you name, at the volume the brief describes. We do not assume a typing speed you have not stated.",
      },
      {
        title: "Team administrators",
        detail:
          "Support to a named team: the diary, the documents and the stakeholders you list. A manager title is not this role unless you describe the management duties.",
      },
    ],
    checks: [
      {
        title: "Right to work",
        detail: "Right to work in the UK is checked before a person starts.",
      },
      {
        title: "Systems and confidentiality",
        detail:
          "Access to your systems stays with you. Tell us if the role sees personal or financial information so the brief is read with that in mind. We do not claim a data-protection accreditation.",
      },
      {
        title: "What this is not",
        detail:
          "Medical reception, ward administration and clinical records are non-clinical or clinical healthcare, as the duties require. Event registration is on the events page.",
      },
      {
        title: "Memberships not confirmed",
        detail: recMembership,
      },
    ],
    relatedNote:
      "A hospital desk and a commercial reception are different briefs. Facilities cleaning of an office is not administration.",
    related: ["non-clinical-healthcare", "facilities-cleaning"],
    faqs: [
      {
        question: "Is medical reception included?",
        answer:
          "No. Booking-in at a hospital or clinic is on the non-clinical healthcare page. This page is offices that are not healthcare settings.",
      },
      {
        question: "Can you cover a receptionist on leave?",
        answer:
          "Yes, when you send the dates, the desk duties, the hours and the postcode. That is temporary staffing. A single day that has already started may be ad hoc cover.",
      },
      {
        question: "Do you recruit permanent administrators?",
        answer:
          "Yes. Permanent recruitment shortlists against the duties you write and coordinates interviews. We do not publish how many days a search takes.",
      },
      {
        question: "Which offices can you cover?",
        answer:
          "Send the office postcode. Stalwyn is based in Leeds and considers sites across the United Kingdom. We do not claim an office in every city.",
      },
    ],
    image: {
      src: "/images/photo-office.webp",
      alt: "Reception professional taking a call at an office desk",
      width: 1200,
      height: 800,
    },
  },
  {
    slug: "clinical-healthcare",
    path: "/sectors/clinical-healthcare",
    navLabel: "Clinical healthcare",
    h1: "Clinical healthcare staffing",
    metaTitle: "Clinical Healthcare Staff | Stalwyn Workforce",
    metaDescription:
      "Clinical care staffing for UK hospitals and care settings. Duties, registrations and the site postcode are named in the brief.",
    cardSummary: "Nurses, healthcare assistants and carers, against the duties you name.",
    summary:
      "Clinical care staffing for hospitals and care settings in the United Kingdom. The brief names the duties, the setting, the shifts and any registration or check the site requires. We do not infer a qualification from a job title. Portering, domestics, ward hosts and medical reception are on the non-clinical page. Stalwyn does not claim Care Quality Commission registration or a place on an NHS framework.",
    solutions: [
      {
        title: "The duties, not the title",
        detail:
          "Write the clinical tasks as they will be done, the supervision the site provides, and the registration or certificate the post requires. A title such as nurse or carer is not a duty list.",
      },
      {
        title: "Hospitals and care settings",
        detail:
          "Name the building postcode. A trust or a group that runs several sites is several briefs when the buildings are not the same place. Hospitals in England are also described on the England healthcare page.",
      },
      {
        title: "Temporary, seasonal and a named shift",
        detail:
          "A dated run of shifts is temporary or seasonal staffing. One absence is ad hoc cover. A clinician you want to employ is permanent recruitment. We do not publish a turnaround in hours.",
      },
      {
        title: "Personal care",
        detail:
          "Flag personal care on the enquiry so the brief is reviewed before it is treated as ordinary cover. Do not leave it inside a general paragraph.",
      },
    ],
    roles: [
      {
        title: "Nurses",
        detail:
          "Only against the registration, the setting and the duties you name. We do not assume a band, a specialty or a pin from the word nurse.",
      },
      {
        title: "Healthcare assistants",
        detail:
          "The support tasks the site lists, including any observations or personal care. Write those tasks plainly.",
      },
      {
        title: "Carers",
        detail:
          "Care duties in the setting you name. Personal care is flagged. Medication tasks are included only when the brief says the site requires them and how they are supervised.",
      },
      {
        title: "Other clinical posts",
        detail:
          "A clinical role that is not one of those titles can still be briefed, if you write the tasks and the registration or check the site requires. We do not add specialties you have not named.",
      },
    ],
    checks: [
      {
        title: "Right to work",
        detail: "Right to work in the UK is checked before a person starts.",
      },
      {
        title: "Registration and disclosure",
        detail:
          "We ask for the registration or certificate the brief names. A standard or enhanced DBS check is requested only where the role is eligible and the brief asks for it. An enhanced certificate is not automatic for every clinical role.",
      },
      {
        title: "What we do not claim",
        detail:
          "Stalwyn does not claim registration with the Care Quality Commission, a place on an NHS framework, or a contract with any trust. Occupational-health documents are asked for only when the brief names a document the person already holds.",
      },
      {
        title: "Memberships not confirmed",
        detail: recMembership,
      },
    ],
    relatedNote:
      "Non-clinical hospital roles are a different page. Office administration is not a clinical desk.",
    related: ["non-clinical-healthcare", "office-administration"],
    further: {
      href: "/healthcare-recruitment",
      title: "Healthcare recruitment in England",
      detail:
        "Hospitals in England are also briefed on a separate page. A hospital outside England stays on this UK page, with the site postcode.",
    },
    faqs: [
      {
        question: "Which clinical roles can a brief cover?",
        answer:
          "Nurses, healthcare assistants, carers, and other clinical posts when you name the duties and any registration or check the site requires. We do not invent specialties from a job title.",
      },
      {
        question: "Is portering or ward hosting on this page?",
        answer:
          "No. Porters, domestic teams, ward hosts and medical receptionists are on the non-clinical healthcare page. Flag personal care if it sits inside a clinical hour.",
      },
      {
        question: "Do you guarantee an enhanced DBS for every clinician?",
        answer:
          "No. We request the check you ask for, and only a standard or enhanced check where the role is eligible. Eligibility is not assumed from the job title.",
      },
      {
        question: "Are hospitals outside England in scope?",
        answer:
          "Send the site postcode. This page is the UK clinical brief. The England page explains hospitals in England in particular. We do not claim a branch, a framework place, or a trust contract.",
      },
    ],
    image: {
      src: "/images/industry-clinical.jpg",
      alt: "Clinician speaking with a hospital receptionist",
      width: 1200,
      height: 628,
    },
  },
];
