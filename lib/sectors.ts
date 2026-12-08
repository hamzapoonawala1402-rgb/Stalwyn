/**
 * Sector pages for Stalwyn Workforce (en-GB).
 * Unconfirmed memberships are marked [PLACEHOLDER] and are not stated as held.
 * Do not add accreditations, framework places, or performance figures here.
 */

export type SectorPoint = {
  title: string;
  detail: string;
};

export type SectorFaq = {
  question: string;
  answer: string;
};

export type SectorImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Sector = {
  slug: string;
  path: string;
  navLabel: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  cardSummary: string;
  summary: string;
  solutions: SectorPoint[];
  roles: SectorPoint[];
  checks: SectorPoint[];
  relatedNote: string;
  related: string[];
  further?: { href: string; title: string; detail: string };
  clinical?: { href: string; title: string; detail: string };
  faqs: readonly [SectorFaq, SectorFaq, SectorFaq, SectorFaq];
  image?: SectorImage;
};

const recMembership =
  "Recruitment & Employment Confederation membership: [PLACEHOLDER]. This is not stated as held.";

const rhaMembership =
  "Road Haulage Association membership: [PLACEHOLDER]. This is not stated as held.";

const siaScheme =
  "SIA Approved Contractor Scheme: [PLACEHOLDER]. This is not stated as held.";

export const sectors: Sector[] = [
  {
    slug: "3pl-warehousing",
    path: "/sectors/3pl-warehousing",
    navLabel: "3PL & warehousing",
    h1: "3PL and warehousing staffing",
    metaTitle: "3PL & Warehousing Staff | Stalwyn Workforce",
    metaDescription:
      "UK 3PL and warehouse staff: pickers, packers, forklift operatives, inventory, dispatch and dated seasonal peaks.",
    cardSummary:
      "Pickers, packers, forklift operatives, inventory and dispatch, including seasonal peaks.",
    summary:
      "Stalwyn supplies people for third-party logistics sites and warehouse floors across the United Kingdom. The work is goods-in, storage, order picking, packing, inventory and dispatch. A production line is a different brief. Driving the vehicle that collects the trailer is a different brief again.",
    solutions: [
      {
        title: "Day-to-day floor cover",
        detail:
          "Receiving, put-away, picking, packing and dispatch are booked as those tasks, not as one job title. The brief names which of them the shift includes, the shift times, the headcount and the site postcode. Two buildings in one company do not share a layout, so the postcode is the floor people will stand on, not the head office.",
      },
      {
        title: "Seasonal peaks",
        detail:
          "A fulfilment window you can already date is one seasonal brief: the first shift, the last shift, and whether headcount is flat or stepped. Stalwyn does not keep a national peak calendar and does not invent a volume for you. If the date, the site or the volume moves, the same team changes the plan from that brief.",
      },
      {
        title: "Inventory and goods-in",
        detail:
          "Cycle counts, location checks and booking stock in are not a picking shift under another name. Say whether the work uses a scanner, a paper list or a voice prompt, and what should happen when a count does not match. Food or drink packing or labelling is reviewed before anyone is proposed.",
      },
      {
        title: "Dispatch cut-offs",
        detail:
          "Marshalling, labelling outbound cartons and loading to a bay are timed to the carrier cut-off you name. Say whether the person uses materials-handling equipment. Closing a trailer and clearing a pick backlog are different jobs, even on the same evening.",
      },
    ],
    roles: [
      {
        title: "Pickers",
        detail:
          "Pick from the face or the location the system names, then stage the order for packing. The brief says whether the pick is cases, eaches, or both.",
      },
      {
        title: "Packers",
        detail:
          "Pack to the method the site uses, apply the label the site specifies, and hand the carton to dispatch. Say if the bench has a weight check or a set carton size.",
      },
      {
        title: "MHE and forklift operatives",
        detail:
          "Counterbalance, reach truck or powered pallet truck, only as the brief names the type. The person needs the training record that site accepts. A picker request is not a forklift booking.",
      },
      {
        title: "Inventory and dispatch",
        detail:
          "Goods-in, cycle counts, marshalling and bay loading. Split these out in the brief so a count is not staffed as a loading shift, or the other way round.",
      },
    ],
    checks: [
      {
        title: "Right to work",
        detail:
          "Right to work in the UK is checked before a person starts. A start date on the brief is not a reason to skip it.",
      },
      {
        title: "MHE training evidence",
        detail:
          "Where the role uses a forklift or other materials-handling equipment, we ask for the certificate or training record your site accepts, matched to the truck type, before anyone is proposed. Stalwyn does not train operators and does not claim to be an accredited training centre.",
      },
      {
        title: "Duties that need a closer look",
        detail:
          "Food or drink production, packing or labelling is flagged on the enquiry. It is not filled from a general warehouse request. The site's own induction still applies on the first shift.",
      },
      {
        title: "Memberships not confirmed",
        detail: recMembership,
      },
    ],
    relatedNote:
      "An HGV yard and a construction site are briefed on their own pages. They are not warehouse picking.",
    related: ["hgv-driving-logistics", "construction-labour"],
    faqs: [
      {
        question: "Can you cover a warehouse peak we have already dated?",
        answer:
          "Yes. Send the dates, the duties, the shifts, the headcount and the postcode as one seasonal brief. Separate last-minute requests for dates you already know are a weaker plan. Stalwyn does not assume when your peak falls.",
      },
      {
        question: "Do you supply forklift drivers as well as pickers?",
        answer:
          "Only when the brief says so and names the truck. Pickers and packers are not booked as forklift operatives. We ask for the training record your site accepts. We do not issue that certificate.",
      },
      {
        question: "Is production-line work included?",
        answer:
          "No. This page is distribution work: goods-in, storage, pick, pack, inventory and dispatch. Assembly on a production line is not this brief. If the task is packing or labelling food or drink, say so on the enquiry so it can be reviewed before anyone is proposed.",
      },
      {
        question: "Which warehouses can you cover?",
        answer:
          "Name the warehouse postcode. Stalwyn Workforce is based in Leeds and considers 3PL and warehouse sites across the United Kingdom. A city name does not say which gate the shift uses. We do not claim a branch in every city.",
      },
    ],
    image: {
      src: "/images/warehouse.webp",
      alt: "Warehouse operative walking across a distribution floor",
      width: 1280,
      height: 720,
    },
  },
  {
    slug: "hgv-driving-logistics",
    path: "/sectors/hgv-driving-logistics",
    navLabel: "HGV driving",
    h1: "HGV and commercial driving recruitment",
    metaTitle: "HGV Driver Recruitment | Stalwyn Workforce",
    metaDescription:
      "Class 1 (C+E), Class 2 (C), 7.5 tonne and multi-drop drivers for UK hirers, with DVLA, CPC and tachograph checks.",
    cardSummary: "Class 1, Class 2, 7.5 tonne and multi-drop drivers, including trunking.",
    summary:
      "Recruitment for professional driving. Class 1 is category C+E. Class 2 is category C. 7.5 tonne work is category C1, or category C if that is the licence the vehicle requires. Multi-drop rounds and trunking are different shifts. Warehouse picking is not included.",
    solutions: [
      {
        title: "Class 1 and Class 2",
        detail:
          "Category C+E is articulated work, still widely called Class 1. Category C is a rigid over 7.5 tonnes, still widely called Class 2. The brief names the category. A request for a driver, with no category, cannot be matched.",
      },
      {
        title: "7.5 tonne and multi-drop",
        detail:
          "A 7.5 tonne vehicle needs the licence the role actually requires, usually category C1. Multi-drop work needs the round: how many drops, whether there is a tail-lift, and whether the driver hands goods to a person or only to a bay. A multi-drop is not booked as a trunk.",
      },
      {
        title: "Trunking",
        detail:
          "A trunk is a scheduled run between yards, often at night. Send the start yard, the destination, the times, and whether the driver couples, tips, or only drives. The postcode is the yard they start from. A local delivery round is a different brief.",
      },
      {
        title: "A named shift, or a permanent seat",
        detail:
          "An unexpected absence is ad hoc cover once the licence, the yard and the work are clear. A driver you want to employ is permanent recruitment, shortlisted against that same description. We do not publish a turnaround in hours. The licence and the distance to the yard decide whether a match is possible.",
      },
    ],
    roles: [
      {
        title: "Class 1 drivers (category C+E)",
        detail:
          "Articulated haulage or trunking, as the brief describes the trailer and the work. Category C is not a substitute when the trailer requires C+E.",
      },
      {
        title: "Class 2 drivers (category C)",
        detail:
          "Rigid vehicles over 7.5 tonnes. Say if the shift is road work, site delivery, or a mix, and name the yard.",
      },
      {
        title: "7.5 tonne drivers",
        detail:
          "Category C1, or category C where you require the fuller licence. The brief says which. This is not category B van work.",
      },
      {
        title: "Multi-drop drivers",
        detail:
          "Planned rounds on the vehicle type you name. The drop count, the tail-lift and the handover belong in the brief.",
      },
      {
        title: "Trunk drivers",
        detail:
          "Point-to-point runs between the sites you name. Not a label for a town-centre multi-drop.",
      },
    ],
    checks: [
      {
        title: "DVLA licence check",
        detail:
          "We ask the driver for a DVLA share code and use it to read the categories and endorsements before anyone is proposed. The code is the check. A job title is not, and a photo of an old paper counterpart is not.",
      },
      {
        title: "Driver CPC",
        detail:
          "Where the driving is in scope of Driver CPC, we ask to see the Driver Qualification Card. If you believe an exemption applies, say so in the brief and why. We do not invent an exemption.",
      },
      {
        title: "Tachograph card",
        detail:
          "Where the vehicle is in scope of the UK drivers' hours rules, we ask to see the digital tachograph card. Right to work in the UK is checked before a start.",
      },
      {
        title: "Memberships not confirmed",
        detail: `${rhaMembership} ${recMembership} Fleet schemes such as FORS are not claimed.`,
      },
    ],
    relatedNote:
      "A warehouse floor and a construction site use different briefs. Driving into those sites is still an HGV brief only when the work is driving.",
    related: ["3pl-warehousing", "construction-labour"],
    faqs: [
      {
        question: "What do Class 1 and Class 2 mean on a brief?",
        answer:
          "Class 1 is category C+E, for articulated lorries. Class 2 is category C, for rigid lorries over 7.5 tonnes. Write the category. A request for a driver, with no category, cannot be matched.",
      },
      {
        question: "Which documents do you check for HGV drivers?",
        answer:
          "A DVLA share code for the licence, the Driver Qualification Card where Driver CPC applies, and the digital tachograph card where the vehicle is in scope. Right to work is checked as well.",
      },
      {
        question: "Can trunking and multi-drop share one booking?",
        answer:
          "Only if the brief describes both and the shifts are real. A night trunk between two yards and a daytime multi-drop are different duties, different hours, and often different licences. Say which one you need.",
      },
      {
        question: "Do you supply car or small-van drivers as HGV drivers?",
        answer:
          "No. Category B work is not an HGV brief. 7.5 tonne driving is category C1 or C, as the role requires, and it stays on this page rather than a car-driving enquiry.",
      },
    ],
    image: {
      src: "/images/photo-transport.webp",
      alt: "HGV driver beside a lorry in a transport yard",
      width: 1200,
      height: 800,
    },
  },
  {
    slug: "construction-labour",
    path: "/sectors/construction-labour",
    navLabel: "Construction labour",
    h1: "Construction labour supply",
    metaTitle: "Construction Labour Supply | Stalwyn Workforce",
    metaDescription:
      "CSCS labourers, site operatives, groundworkers and traffic marshals for UK sites. You name the card and the duties.",
    cardSummary:
      "CSCS labourers, site operatives, groundworkers, traffic marshals and banksmen.",
    summary:
      "Labour for UK construction sites: CSCS labourers, general site operatives, groundworkers, and traffic marshals or banksmen. The card and the task come from your site rules. A labourer request is not a trade. 'Site staff' is not a skill.",
    solutions: [
      {
        title: "General site labour",
        detail:
          "Moving materials, keeping a work area clear, and supporting a gang. The brief names the site postcode, the contractor, the shift and the CSCS card your induction accepts. People are proposed against that card, not against a guess about which colour will do.",
      },
      {
        title: "Groundworkers",
        detail:
          "Hand digging, laying and supporting an excavation, as you describe the task. Operating plant is not included unless the brief names the machine and the ticket your site accepts. A groundworker request without that ticket is not a plant-operator booking.",
      },
      {
        title: "Traffic marshals and banksmen",
        detail:
          "A traffic marshal manages vehicles and pedestrians at a gate or on a haul route. A banksman signals plant or a vehicle to the person driving it. Say which duty it is, and whether your site wants a ticket or only its own induction. This is not HGV driving, and it is not door supervision.",
      },
      {
        title: "Project length",
        detail:
          "A package with a start and an end is temporary staffing. One gate short of a marshal for a single shift is ad hoc cover, once the duties and the postcode are clear. A ganger you want to employ is permanent recruitment.",
      },
    ],
    roles: [
      {
        title: "CSCS labourers",
        detail:
          "The occupation printed on the card is the one your site named. We do not decide that a different card will pass the gate.",
      },
      {
        title: "General site operatives",
        detail:
          "The tasks you list for that package: materials, housekeeping of the work area, and support to a gang. Not a blank operative title.",
      },
      {
        title: "Groundworkers",
        detail:
          "The hand work you describe. Plant only when the brief names the machine and the ticket.",
      },
      {
        title: "Traffic marshals",
        detail:
          "Vehicle and pedestrian control at the point you name. Say if a traffic-marshal ticket is required or if the site induction is the requirement.",
      },
      {
        title: "Banksmen",
        detail:
          "Signalling plant or vehicles, where the site asks for that duty. Name the ticket if the site will not accept induction alone.",
      },
    ],
    checks: [
      {
        title: "Right to work",
        detail: "Right to work in the UK is checked before a person starts on site.",
      },
      {
        title: "CSCS or the card the site names",
        detail:
          "We ask to see the card your induction accepts, and we match the name and the expiry to the person before anyone is proposed. We do not issue CSCS cards. If the site uses a different scheme, name that scheme. We do not claim CITB approval or any other training-body status.",
      },
      {
        title: "Extra tickets, and security duties",
        detail:
          "Only the extra ticket the brief names is asked for, such as a banksman ticket where you require one. Marshalling on a construction site is not treated as door supervision. If the duty is licensable security, say so: an SIA licence is then part of the check. " +
          siaScheme,
      },
      {
        title: "What the person must bring",
        detail:
          "Say what the person must arrive with, including PPE your site will not lend. We do not assume a standard kit. The site induction remains the contractor's. " +
          recMembership,
      },
    ],
    relatedNote:
      "Warehouse work and HGV driving are not construction labour, even when the load is building materials.",
    related: ["3pl-warehousing", "hgv-driving-logistics"],
    faqs: [
      {
        question: "Which CSCS card do you ask for?",
        answer:
          "The card your site names, including the occupation printed on it. We do not assume a green labourer card is enough for every gate. If the card must be a different scheme, name that scheme.",
      },
      {
        question: "Do traffic marshals need an SIA licence?",
        answer:
          "Not by default. Marshalling vehicles on a construction site is not door supervision. If the duty is licensable security, say so, and an SIA licence is checked. " +
          siaScheme,
      },
      {
        question: "Will you send trades if we ask for labourers?",
        answer:
          "No. A carpenter, electrician or plant operator is a different brief, with the trade and the card written down. Labourers are not a stand-in for that booking.",
      },
      {
        question: "Can one booking cover several sites?",
        answer:
          "No. Each site postcode is its own brief. Someone who can reach one gate is not assumed for another, even on the same contract.",
      },
    ],
  },
  {
    slug: "event-venues",
    path: "/sectors/event-venues",
    navLabel: "Event venues",
    h1: "Event venue staffing",
    metaTitle: "Event Venue Staffing UK | Stalwyn Workforce",
    metaDescription:
      "Exhibition, conference and venue crews across the UK: front of house, stewarding, and set-up and turnaround. Not hotel or restaurant work.",
    cardSummary:
      "Exhibitions, conferences, front of house, stewarding, and set-up and turnaround.",
    summary:
      "Staff for exhibitions, conferences and other venues: front of house, stewarding, and the crew who build a floor and turn it around. Hotel staffing is not supplied. Restaurant and bar service is not supplied. Stadium matchdays and stadium concerts have their own page.",
    solutions: [
      {
        title: "Exhibitions and conferences",
        detail:
          "Registration, directing visitors, a cloakroom, and floor support while the show is open. The brief names the venue postcode, the open hours, the call time and whether the person sits at a desk or stands on the floor. 'Event staff' on its own is not a duty list.",
      },
      {
        title: "Front of house",
        detail:
          "Meeting guests, checking tickets or badges, and answering straightforward questions about the building. It is not security. Searches, and any duty that includes refusing entry, are flagged on the enquiry and reviewed before anyone is proposed.",
      },
      {
        title: "Stewarding",
        detail:
          "Helping people move, watching an aisle or a gate, and reporting problems to the venue lead. Where the activity is licensable security, an SIA licence has to be in the brief. Ordinary stewarding is not booked as security, and security is not booked as welcome staff.",
      },
      {
        title: "Set-up and turnaround",
        detail:
          "Building and clearing a floor: tables, barriers, signage and loading, to the schedule you set. Say if the work is days, nights, or a short turnaround between two events. A show week you can already date should be one brief, not a string of emergencies.",
      },
    ],
    roles: [
      {
        title: "Exhibition and conference staff",
        detail:
          "Desk and floor roles while a show is open, against the call times and the hall you name.",
      },
      {
        title: "Front-of-house hosts",
        detail:
          "Guest welcome, tickets or badges, and directions. Not searches, and not refusing entry, unless you flag those duties.",
      },
      {
        title: "Stewards",
        detail:
          "Aisles, gates and guest movement for the venue lead. Licensable security is a separate line on the brief.",
      },
      {
        title: "Set-up crew",
        detail:
          "The build: furniture, barriers, signage and the loading you describe. Not a construction-site booking unless the work is actually a construction site.",
      },
      {
        title: "Turnaround crew",
        detail:
          "Clearing and resetting between sessions or between two shows, including night calls when that is the schedule.",
      },
    ],
    checks: [
      {
        title: "Right to work, call time and gate",
        detail:
          "Right to work in the UK is checked before a start. The brief still has to carry the call time and the venue postcode. A city name is not a gate.",
      },
      {
        title: "SIA licence, only where the duty needs one",
        detail:
          "An SIA licence is asked for only where the duty is licensable under the Private Security Industry Act 2001, such as manned guarding or door supervision. Ticket checks and directing guests are not that, unless you add searches or refusing entry. " +
          siaScheme,
      },
      {
        title: "Memberships not confirmed",
        detail:
          recMembership +
          " Stalwyn does not claim a crowd-management accreditation of its own.",
      },
    ],
    relatedNote:
      "A stadium matchday is a different page. Construction labour is not venue stewarding.",
    related: ["stadium-staffing", "construction-labour"],
    faqs: [
      {
        question: "Is this hotel, restaurant or bar staffing?",
        answer:
          "No. Hotels, restaurants and bars are not supplied. A venue that has a café is in scope only for the event duties in the brief, not for running that café as a hospitality business.",
      },
      {
        question: "Do stewards need an SIA licence?",
        answer:
          "Only when the duty is licensable security, such as manned guarding or door supervision. Directing guests and checking tickets are not that, unless the shift adds searches or refusing entry. Those additions are reviewed before anyone is proposed. " +
          siaScheme,
      },
      {
        question: "How do I brief a show that runs for several days?",
        answer:
          "Send one brief with each call time, the duties and the headcount. Use seasonal staffing when the dates are a busy period you can already see, and temporary staffing when it is a planned assignment that is not that peak. One extra day that was not on the plan can still be ad hoc cover.",
      },
      {
        question: "Do stadium concerts sit on this page?",
        answer:
          "No. Matchdays and concerts inside a stadium are on the stadium staffing page. An exhibition hall or a conference centre stays here.",
      },
    ],
  },
  {
    slug: "stadium-staffing",
    path: "/sectors/stadium-staffing",
    navLabel: "Stadium staffing",
    h1: "Stadium and matchday staffing",
    metaTitle: "Stadium & Matchday Staff | Stalwyn Workforce",
    metaDescription:
      "Matchday and concert crews for UK stadiums: concourse catering, spectator services and stewarding, against your dates.",
    cardSummary:
      "Matchday and concert operations, concourse catering, spectator services and stewarding.",
    summary:
      "Operations staff for stadium matchdays and for concerts in a stadium: concourse catering, spectator services and stewarding. Send the fixture list or the concert dates you already hold. Exhibitions and conferences are a separate page. Hotel and restaurant staffing is not supplied.",
    solutions: [
      {
        title: "Matchday operations",
        detail:
          "From gates opening to the clear-down: the posts you name on the approach, the concourse and the stands. Send the fixture, the start time, the call time and the headcount for each post. A run of dates you can already list is one seasonal brief.",
      },
      {
        title: "Concerts in the stadium",
        detail:
          "A concert uses the building on a different date and with a different crowd pattern. Brief that date on its own. A football fixture list does not cover a show unless you say the show is on it.",
      },
      {
        title: "Concourse catering",
        detail:
          "Service at a kiosk, a pass or a servery inside the stadium for that event: the products you name, and whether alcohol is sold. This is not a restaurant contract. If alcohol is sold, the premises licence and the authorisation to sell stay with the stadium. We do not hold that licence. Say if anyone you want proposed must be 18 or over because of what is served.",
      },
      {
        title: "Spectator services and stewarding",
        detail:
          "Wayfinding, assistance points, and stewarding under the stadium's event plan. We supply people against the posts you describe. We do not write the safety certificate and we do not replace the safety officer. Searches and refusing entry are flagged. Licensable security needs an SIA licence in the brief.",
      },
    ],
    roles: [
      {
        title: "Matchday operations staff",
        detail:
          "The posts on a fixture, from the call time you set to the clear-down. Each post is named, not grouped as 'matchday staff'.",
      },
      {
        title: "Concert operations staff",
        detail:
          "The same building on a concert date, briefed as that show. The crowd pattern is not copied from a league fixture.",
      },
      {
        title: "Concourse catering staff",
        detail:
          "Service at the point you name, for the products you name, for that event only.",
      },
      {
        title: "Spectator services staff",
        detail:
          "Directions, assistance points and guest information under your event plan. Not clinical care.",
      },
      {
        title: "Stewards",
        detail:
          "Stewarding posts in the stadium plan. Licensable security is separate and has to be flagged.",
      },
    ],
    checks: [
      {
        title: "Right to work and age",
        detail:
          "Right to work in the UK is checked before a start. Where a post requires a minimum age, including where alcohol is served, say so. We do not guess it from the word catering.",
      },
      {
        title: "SIA licence, only for licensable duties",
        detail:
          "An SIA licence is asked for only where the duty is licensable. Stewarding a concourse is not booked as door supervision unless you say the shift includes that work. " +
          siaScheme,
      },
      {
        title: "What stays with the stadium",
        detail:
          "Accreditation, the pre-event briefing and the safety certificate stay with the ground. We do not issue stadium passes. We do not claim Sports Grounds Safety Authority approval. " +
          recMembership,
      },
    ],
    relatedNote:
      "Exhibitions and conferences use the event venues page. Site labour is not matchday stewarding.",
    related: ["event-venues", "construction-labour"],
    faqs: [
      {
        question: "Can you staff a fixture list rather than one match?",
        answer:
          "Yes, when you send the dates, the posts and the headcount together. That is a seasonal brief. A rearranged fixture is added when the new date is known. We do not invent fixtures.",
      },
      {
        question: "Is concourse catering restaurant staffing?",
        answer:
          "No. It is service at a point inside the stadium for that event. Hotels, restaurants and bars are not supplied as businesses. If alcohol is sold, the premises licence stays with the stadium. Stalwyn does not hold it.",
      },
      {
        question: "Who holds the safety certificate?",
        answer:
          "The stadium. Stalwyn does not claim a safety certificate or Sports Grounds Safety Authority approval. Tell us the posts in your plan. We do not rewrite the plan.",
      },
      {
        question: "How is this different from event venue staffing?",
        answer:
          "Event venues are exhibitions, conferences and other halls. This page is stadium matchdays and stadium concerts. Stewarding is briefed against the site it actually happens in.",
      },
    ],
    image: {
      src: "/images/photo-events.webp",
      alt: "Venue staff setting up a queue in a stadium concourse",
      width: 1200,
      height: 800,
    },
  },
  {
    slug: "non-clinical-healthcare",
    path: "/sectors/non-clinical-healthcare",
    navLabel: "Non-clinical healthcare",
    h1: "Non-clinical healthcare staffing",
    metaTitle: "Non-Clinical Hospital Staff | Stalwyn Workforce",
    metaDescription:
      "Hospital porters, domestic and hygiene teams, ward hosts and medical receptionists across the UK. Not clinical care.",
    cardSummary:
      "Hospital porters, domestic teams, ward hosts and medical receptionists. Not clinical care.",
    summary:
      "Non-clinical staff for hospitals and other healthcare buildings in the United Kingdom: hospital porters, domestic and hygiene teams, ward hosts and medical receptionists. Nursing and healthcare assistant work are not on this page. In England those roles are a separate clinical brief.",
    solutions: [
      {
        title: "Hospital portering",
        detail:
          "Moving post, linen, specimens and equipment, and accompanying a patient between departments only in the way the brief describes. Going with a wheelchair or a bed is portering when it is not treatment and not personal care. If a task is personal care, send it as a clinical brief for an English hospital, not as portering.",
      },
      {
        title: "Domestic and hygiene teams",
        detail:
          "Cleaning wards and departments to the specification the site gives: the areas, the frequency and the products the site provides. This is not a commercial office clean, and it is not instrument decontamination unless the brief says that and the site will train for it. We do not claim an infection-control accreditation.",
      },
      {
        title: "Ward hosts",
        detail:
          "Meeting people on a ward, a drinks round or a meal service, where the site uses hosts for that, and answering non-clinical questions. Medication is not included. Personal care is not included. The brief should say who the host reports to for the operational work, without asking us to supply a clinician.",
      },
      {
        title: "Medical reception",
        detail:
          "A desk in outpatients or a department: booking in, directions, and the records or calls the brief lists. It is not triage and it is not clinical advice. A title such as ward admin is not a duty list. Write the hour as it is actually spent.",
      },
    ],
    roles: [
      {
        title: "Hospital porters",
        detail:
          "The moves you list: post, linen, specimens, equipment, and patient moves that are not care. The departments and the shift pattern belong in the brief.",
      },
      {
        title: "Domestic and hygiene operatives",
        detail:
          "Ward and department cleaning to the site specification, including the products the site provides.",
      },
      {
        title: "Ward hosts",
        detail:
          "Non-clinical ward support as the site defines it, such as meeting visitors or serving meals and drinks. Not medication and not personal care.",
      },
      {
        title: "Medical receptionists",
        detail:
          "Reception and booking-in at the desk you name. Not clinical advice, and not a general office role in a building that is not a healthcare setting.",
      },
    ],
    checks: [
      {
        title: "Right to work",
        detail: "Right to work in the UK is checked before a person starts.",
      },
      {
        title: "Disclosure checks",
        detail:
          "A basic DBS check is requested where you ask for one. A standard or enhanced check is requested only where the role is eligible under the Disclosure and Barring Service rules, and only when the brief asks. An enhanced certificate is not automatic for portering, cleaning or reception. We do not claim a place on an NHS framework.",
      },
      {
        title: "Occupational health evidence",
        detail:
          "Vaccination or occupational-health documents are asked for only when the brief names a document the person already holds. We do not run a clinic and we do not invent a clearance. Identity badges stay with the site.",
      },
      {
        title: "What this is not",
        detail:
          "Stalwyn does not claim registration with the Care Quality Commission. Regulated clinical activities are not supplied from this page. In England they are a separate brief. " +
          recMembership,
      },
    ],
    relatedNote:
      "Front of house at a venue is not a hospital role. It is listed here so the two briefs are not mixed up.",
    related: ["event-venues", "stadium-staffing"],
    further: {
      href: "/healthcare-recruitment",
      title: "Healthcare recruitment in England",
      detail:
        "Hospitals in England are also briefed on a separate non-clinical page. Scotland and Wales stay on this UK page.",
    },
    clinical: {
      href: "/clinical-care",
      title: "Clinical care recruitment in England",
      detail:
        "Registered nurses and healthcare assistants, including personal care where the brief describes it, are recruited for hospitals in England. They are not requested from this page.",
    },
    faqs: [
      {
        question: "Do you supply nurses, healthcare assistants or carers?",
        answer:
          "Not from this page. Registered nurses and healthcare assistants for hospitals in England are on the clinical care page. This page remains porters, domestic teams, ward hosts and medical receptionists.",
      },
      {
        question: "What does a ward host do on your briefs?",
        answer:
          "Only the non-clinical tasks the site lists, such as meeting visitors or serving meals and drinks. The host does not give medication and does not carry out personal care. If those duties appear, use the clinical care brief for an English hospital.",
      },
      {
        question: "Will each person have an enhanced DBS certificate?",
        answer:
          "No. We request the check you ask for, and only a standard or enhanced check where the role is eligible. An enhanced certificate is not automatic for portering, domestic work or medical reception.",
      },
      {
        question: "Is domestic work the same as commercial cleaning?",
        answer:
          "No. Domestic and hygiene work on this page is inside a healthcare building, to that site's specification. A commercial office clean is a different enquiry. Medical reception is the desk you describe, not general admin in a non-healthcare office.",
      },
    ],
  },
];

function validateSectors(list: Sector[]) {
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  const slugs = new Set<string>();
  const h1s = new Set<string>();

  for (const sector of list) {
    if (slugs.has(sector.slug)) throw new Error(`Duplicate slug ${sector.slug}`);
    slugs.add(sector.slug);
    if (sector.path !== `/sectors/${sector.slug}`) {
      throw new Error(`Path mismatch for ${sector.slug}`);
    }
    if (sector.metaTitle.length >= 60) {
      throw new Error(`${sector.slug} title is ${sector.metaTitle.length} characters`);
    }
    if (sector.metaDescription.length >= 155) {
      throw new Error(`${sector.slug} description is ${sector.metaDescription.length} characters`);
    }
    if (titles.has(sector.metaTitle)) throw new Error(`Duplicate title: ${sector.metaTitle}`);
    if (descriptions.has(sector.metaDescription)) {
      throw new Error(`Duplicate description on ${sector.slug}`);
    }
    titles.add(sector.metaTitle);
    descriptions.add(sector.metaDescription);
    if (h1s.has(sector.h1)) throw new Error(`Duplicate h1: ${sector.h1}`);
    h1s.add(sector.h1);
    if (sector.faqs.length !== 4) throw new Error(`${sector.slug} needs 4 FAQs`);
    if (sector.related.length < 2) throw new Error(`${sector.slug} needs related sectors`);
    if (sector.related.includes(sector.slug)) throw new Error(`${sector.slug} relates to itself`);
    for (const slug of sector.related) {
      if (!list.some((item) => item.slug === slug)) {
        throw new Error(`${sector.slug} related slug missing: ${slug}`);
      }
    }
    const questions = new Set<string>();
    for (const faq of sector.faqs) {
      if (questions.has(faq.question)) throw new Error(`Duplicate FAQ on ${sector.slug}`);
      questions.add(faq.question);
      if (!faq.answer.trim()) throw new Error(`Empty FAQ answer on ${sector.slug}`);
    }
  }
}

validateSectors(sectors);

export function getSector(slug: string) {
  return sectors.find((sector) => sector.slug === slug);
}

export function relatedSectors(sector: Sector) {
  return sector.related.map((slug) => {
    const match = getSector(slug);
    if (!match) throw new Error(`Unknown related sector ${slug} on ${sector.slug}`);
    return match;
  });
}

export function sectorFaqJsonLd(origin: string, sector: Sector) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${origin}${sector.path}#sector-faq`,
    url: `${origin}${sector.path}#sector-faq`,
    inLanguage: "en-GB",
    isPartOf: { "@id": `${origin}/#website` },
    mainEntity: sector.faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
