/**
 * Regional hub pages for Stalwyn Workforce (en-GB).
 * These describe the kinds of sites considered in each part of the UK.
 * They are not offices, branches, or standing local teams. The only office is in Leeds.
 * Do not add accreditations, framework places, client names, or performance figures here.
 */

export type RegionPoint = {
  title: string;
  detail: string;
};

export type Region = {
  slug: string;
  path: string;
  navLabel: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  cardSummary: string;
  summary: string;
  context: RegionPoint[];
  briefing: RegionPoint[];
};

export const locations: Region[] = [
  {
    slug: "london-south-east",
    path: "/locations/london-south-east",
    navLabel: "London & South East",
    h1: "Staffing in London and the South East",
    metaTitle: "London & South East Staff | Stalwyn Workforce",
    metaDescription:
      "Stadiums, event venues, non-clinical NHS cover, Heathrow and M25 logistics, and construction across London and the South East.",
    cardSummary:
      "Stadiums, major venues, non-clinical NHS cover, Heathrow and M25 logistics, and construction.",
    summary:
      "London and the South East is one enquiry area, not one journey. A stadium in London, a cargo site near Heathrow, a warehouse on the M25 and a construction phase in Kent or Essex are different posts. Stalwyn is based in Leeds. This page is not a London office, and it is not a promise that someone can reach every postcode inside the M25.",
    context: [
      {
        title: "Stadiums and large event venues",
        detail:
          "Matchdays, concerts and exhibitions in London and the South East are briefed as the dates you already have: the venue postcode, the call times, the posts and the headcount. Front of house, spectator services, catering support on a concourse, stewarding and setup or turnaround are different duties. A licence is asked for only when the duty is licensable under the Private Security Industry Act 2001. This is not hotel or restaurant staffing, and a fixture at one venue is not cover for a site the other side of the orbital.",
      },
      {
        title: "Non-clinical cover for NHS trusts",
        detail:
          "Hospital porters, domestic and hygiene staff, ward hosts and medical receptionists can be briefed for NHS trusts in London and the South East. The brief names the hospital postcode and the shift. Registered nurses and healthcare assistants are a separate clinical brief for that English hospital. Stalwyn does not claim a place on an NHS framework or a contract with any trust.",
      },
      {
        title: "Heathrow and M25 logistics",
        detail:
          "Cargo and distribution around Heathrow, and warehouse parks along the M25, are logistics briefs: goods-in, pick, pack, inventory, dispatch, or driving, as the duties say. The postcode decides which side of the motorway the shift is on. A Heathrow goods-in shift is not a central London venue shift, and a picker request is not an HGV booking.",
      },
      {
        title: "Construction on both sides of the orbital",
        detail:
          "City sites and infrastructure phases are booked with the site postcode, the phase, the shifts and the card that site's induction accepts. A central London gate and a site in the wider South East are different travel. Stalwyn does not train operatives and does not claim a CITB or contractor accreditation.",
      },
    ],
    briefing: [
      {
        title: "Name the postcode, not the region",
        detail:
          "London, the South East, or a borough name does not tell us which gate, yard or reception the shift uses. Send the site postcode with the duties, the headcount and the shift times.",
      },
      {
        title: "There is no London office",
        detail:
          "The only office is at Limewood Approach, Leeds. People are proposed when someone suitable can reach the postcode for the shifts you named. A London address on a letterhead is not a local branch.",
      },
      {
        title: "A central London call is not an M25 call",
        detail:
          "Travel across the South East is the constraint. Split a central venue, a Heathrow or M25 logistics site, and an outlying construction phase into separate briefs when the posts are not the same place.",
      },
    ],
  },
  {
    slug: "midlands",
    path: "/locations/midlands",
    navLabel: "The Midlands",
    h1: "Staffing in the Midlands",
    metaTitle: "Midlands Logistics Staff | Stalwyn Workforce",
    metaDescription:
      "Golden Triangle 3PL hubs, HGV trunking corridors, NEC and arena events, and construction across the Midlands.",
    cardSummary:
      "Golden Triangle 3PL hubs, HGV trunking, NEC and arena events, and construction.",
    summary:
      "The Midlands is where many national distribution sites sit, between the M1, the M6 and the M42, often called the Golden Triangle. That geography is not a Stalwyn branch. A national distribution centre, a trunking start, an exhibition build at the NEC and a construction phase are different briefs. The office is in Leeds.",
    context: [
      {
        title: "Golden Triangle distribution sites",
        detail:
          "Third-party logistics sites in this area are briefed by postcode, not by the phrase Golden Triangle. Goods-in, picking, packing, inventory and dispatch are named separately. Say whether the shift uses a counterbalance, a reach truck or a powered pallet truck, and send the training record that site accepts. Stalwyn does not keep a map of every park and does not invent a volume for a peak you have not dated.",
      },
      {
        title: "Trunking on the M1, M6 and M42",
        detail:
          "Class 1 (category C+E), Class 2 (category C) and 7.5 tonne work is booked as the category, the start postcode and the kind of running: trunking or multi-drop. A start near the M1 is not the same shift as a Birmingham multi-drop. Right to work is checked before a start. Where the role needs it, we ask for a DVLA share code, a Driver CPC card and a digital tachograph card. Stalwyn does not claim Road Haulage Association membership.",
      },
      {
        title: "NEC campus and arena dates",
        detail:
          "Exhibition build, open days and arena calls in the Midlands are dated briefs: the hall or arena, the call times, the posts and the headcount. A build day and a public open day are different duties. This is not hotel or restaurant staffing. Being near the NEC is not a reason to leave the venue postcode off the brief.",
      },
      {
        title: "Construction phases across the Midlands",
        detail:
          "East Midlands and West Midlands sites are separate journeys. Send the phase, the shifts and the card the induction accepts. Plant and trades are included only when the brief names them. One contractor working on two sites is two briefs.",
      },
    ],
    briefing: [
      {
        title: "Name the site, not the Golden Triangle",
        detail:
          "The Golden Triangle describes where many distribution sites are. It is not a gate. The brief needs the building postcode, the tasks and the shift pattern.",
      },
      {
        title: "There is no Midlands office",
        detail:
          "Stalwyn does not have a Birmingham, Leicester, Northampton or Coventry branch. Cover depends on who can reach that postcode for those shifts.",
      },
      {
        title: "East and West Midlands are different journeys",
        detail:
          "A site on the M1 corridor and a site on the M6 are not interchangeable. If the work moves park, send a new postcode rather than extending the old brief.",
      },
    ],
  },
  {
    slug: "north-west",
    path: "/locations/north-west",
    navLabel: "North West England",
    h1: "Staffing in North West England",
    metaTitle: "North West England Staff | Stalwyn Workforce",
    metaDescription:
      "Manchester and Liverpool stadiums, port and 3PL distribution, non-clinical healthcare and construction in the North West.",
    cardSummary:
      "Manchester and Liverpool stadiums, port and inland 3PL, healthcare and construction.",
    summary:
      "North West England covers two large cities and the logistics that sits between them. Manchester and Liverpool are not one travel area. Stadium operations, port-linked distribution, inland warehouses, non-clinical hospital cover and construction each need their own postcode. There is no Stalwyn office in Manchester or Liverpool. The base is in Leeds.",
    context: [
      {
        title: "Manchester and Liverpool matchdays",
        detail:
          "Matchday and concert operations are briefed per stadium: concourse catering support, spectator services, stewarding and the turnaround before or after the event. A Manchester call does not staff a Liverpool turnaround. Send the fixture or concert date, the posts and the headcount. Licensable security duties are treated under the Private Security Industry Act 2001. Hotel and restaurant staffing is not part of this work.",
      },
      {
        title: "Port-linked and inland distribution",
        detail:
          "Distribution connected with the Port of Liverpool, and inland warehouse parks around Greater Manchester and the wider North West, are logistics sites. Port-side handling and an inland pick face are different duties, even for the same product. Name goods-in, pick, pack, inventory, dispatch or driving. Stalwyn does not claim to staff the port authority or any named park.",
      },
      {
        title: "Non-clinical hospital cover",
        detail:
          "Porters, domestic and hygiene staff, ward hosts and medical receptionists can be requested for hospitals in Greater Manchester, Liverpool and the wider North West. Registered nurses and healthcare assistants are a separate clinical brief. No NHS framework place and no trust contract is claimed.",
      },
      {
        title: "City and infrastructure sites",
        detail:
          "Construction labour is the site postcode, the phase and the card that induction accepts. A Manchester city site and a Liverpool or wider North West site do not share a journey or an induction. Stalwyn does not provide the training and does not claim a contractor scheme.",
      },
    ],
    briefing: [
      {
        title: "Manchester and Liverpool are separate briefs",
        detail:
          "Write the city as well as the postcode, not instead of it. A person who can reach a Manchester stadium for a kick-off cannot be assumed to reach a Liverpool stadium the same day. The postcode is what we check.",
      },
      {
        title: "There is no North West office",
        detail:
          "Leeds is the only office. We do not describe a standing team in Manchester, Liverpool, Warrington or Preston.",
      },
      {
        title: "Port work and an inland warehouse are different duties",
        detail:
          "Say which one the shift is. If both sites need people on the same day, send two briefs so the headcount is not mixed.",
      },
    ],
  },
  {
    slug: "yorkshire-north-east",
    path: "/locations/yorkshire-north-east",
    navLabel: "Yorkshire & North East",
    h1: "Staffing in Yorkshire and the North East",
    metaTitle: "Yorkshire & North East Staff | Stalwyn Workforce",
    metaDescription:
      "M1 and M62 warehousing and HGV routes, arenas, non-clinical healthcare and civil projects in Yorkshire and the North East.",
    cardSummary:
      "M1 and M62 warehousing and HGV routes, arenas, healthcare and civil projects.",
    summary:
      "The Leeds office is in this region. That does not make Sheffield, Hull or Newcastle a local shift. Yorkshire and the North East runs from warehousing on the M1 and the M62, across HGV routes including the A1(M), to arena dates and non-clinical hospital cover and civil projects. Each site is still a postcode.",
    context: [
      {
        title: "The Leeds office is not the whole region",
        detail:
          "Limewood Approach, Leeds, LS14 1G is the business address. Employers in Leeds use the same enquiry as employers in the North East. An LS postcode is useful when the site is in Leeds. It is not a substitute for a site in Newcastle, Teesside, Sheffield or Humberside. There is no second office.",
      },
      {
        title: "M1 and M62 warehouses and driving",
        detail:
          "Warehouse and HGV work follows the M1 through Yorkshire, the M62 across the Pennines, and the A1(M). A west-facing M62 site and a site on the M1 are different start points for both warehouse teams and drivers. Name the category where it is driving: Class 1 (C+E), Class 2 (category C) or 7.5 tonne. Share code, Driver CPC and tachograph card are asked for when the role needs them.",
      },
      {
        title: "Arena dates in Leeds, Sheffield and Newcastle",
        detail:
          "Arena and venue calls are dated one building at a time. A Leeds arena night, a Sheffield date and a Newcastle date are three briefs if they are three postcodes. Duties might be front of house, spectator services, concourse catering support, stewarding or turnaround. This is not hotel or restaurant work.",
      },
      {
        title: "Hospitals and civil engineering",
        detail:
          "Non-clinical hospital roles are porters, domestic and hygiene staff, ward hosts and medical receptionists. Registered nurses and healthcare assistants in England are a separate clinical brief, and no NHS framework is claimed. Civil projects, including highways and utilities, are briefed as the phase and the card that site asks for. A hospital and a civil site are not one booking.",
      },
    ],
    briefing: [
      {
        title: "Leeds, Sheffield and Newcastle are not one site",
        detail:
          "Put the town and the postcode on the brief. The office being in Leeds does not tell us which reception, yard or arena door people should use.",
      },
      {
        title: "The office does not make a North East shift local",
        detail:
          "Someone who can work a Leeds warehouse shift is not automatically available for a Newcastle or Teesside start. Say the shift times so travel can be judged against that postcode.",
      },
      {
        title: "Warehouse, driving, venue and civil work stay separate",
        detail:
          "A peak on an M62 site, an HGV route, an arena call and a civil phase are different duties. Do not fold them into one headcount because they sit in the same region.",
      },
    ],
  },
  {
    slug: "scotland",
    path: "/locations/scotland",
    navLabel: "Scotland",
    h1: "Staffing in Scotland",
    metaTitle: "Scotland Staffing Cover | Stalwyn Workforce",
    metaDescription:
      "Central Belt logistics, Edinburgh and Glasgow venues and stadiums, non-clinical healthcare and construction in Scotland.",
    cardSummary:
      "Central Belt logistics, Edinburgh and Glasgow venues and stadiums, healthcare and construction.",
    summary:
      "Scotland is briefed from the site postcode, not from a Glasgow office. Stalwyn has no office in Scotland. The Central Belt, between Glasgow and Edinburgh, is where many logistics, venue and construction enquiries sit. The Highlands, the islands and the Central Belt are not the same journey, and none of them is a same-day assumption from Leeds.",
    context: [
      {
        title: "Central Belt warehouses",
        detail:
          "Distribution sites around Glasgow and Edinburgh, including along the M8, M74 and M9, are warehouse briefs when the duties are goods-in, pick, pack, inventory or dispatch. A Glasgow postcode and an Edinburgh postcode are different starts. Say if materials-handling equipment is used, and which truck type. Stalwyn does not train operators.",
      },
      {
        title: "Edinburgh and Glasgow venues",
        detail:
          "Conferences, exhibitions, matches and concerts are dated per venue. Edinburgh and Glasgow are not one call, including during a festival period. Front of house, stewarding, spectator services and setup or turnaround are written as those tasks. Hotel and restaurant staffing is not supplied. A licence is relevant only where the duty is licensable.",
      },
      {
        title: "Non-clinical roles in Scottish hospitals",
        detail:
          "Porters, domestic and hygiene staff, ward hosts and medical receptionists can be requested for NHS hospitals in Scotland. The hospital postcode and the shift are required. Clinical care is recruited for hospitals in England, not on a Scottish brief. Stalwyn does not claim a contract with a health board.",
      },
      {
        title: "Construction beyond a Central Belt assumption",
        detail:
          "A construction phase is the site postcode, the shifts and the card that induction accepts. A Central Belt site does not cover a site further north or south. Distance from Leeds is not a published start time. The limit is whether someone suitable can reach that postcode for the shifts named.",
      },
    ],
    briefing: [
      {
        title: "Glasgow and Edinburgh are separate briefs",
        detail:
          "Do not send Scotland, or Central Belt, as the site. Name the city and the postcode. If both cities need people, they are two enquiries.",
      },
      {
        title: "Distance from Leeds is not a start time",
        detail:
          "We do not publish a turnaround in hours for Scottish sites. Ad hoc cover is discussed once the duties, the postcode and the headcount are known. It is not guaranteed because the date is close.",
      },
      {
        title: "The Central Belt is not the whole of Scotland",
        detail:
          "A brief for a Glasgow or Edinburgh site is not cover for the Highlands or the islands. Send the actual postcode even when the work feels remote from the Central Belt.",
      },
    ],
  },
  {
    slug: "wales-south-west",
    path: "/locations/wales-south-west",
    navLabel: "Wales & South West",
    h1: "Staffing in Wales and the South West",
    metaTitle: "Wales & South West Staff | Stalwyn Workforce",
    metaDescription:
      "M4 corridor distribution, stadiums and venues, non-clinical healthcare and infrastructure labour in Wales and the South West.",
    cardSummary:
      "M4 corridor distribution, stadiums and venues, healthcare and infrastructure labour.",
    summary:
      "Wales and the South West share the M4 corridor and little else as a single trip. South Wales and the area around Bristol are different journeys because of the Severn crossing, and Devon or Cornwall is further again. Distribution, stadiums and venues, non-clinical healthcare and infrastructure labour are briefed per postcode. There is no Stalwyn office in Cardiff or Bristol. The office is in Leeds.",
    context: [
      {
        title: "Distribution along the M4",
        detail:
          "Warehouse and fulfilment sites along the M4, including around Newport, Cardiff and Bristol, are 3PL briefs when the work is goods-in, picking, packing, inventory or dispatch. A site west of the Severn is not the same shift as a site east of it. Name the building postcode. Driving work is a separate brief, with the licence category written down.",
      },
      {
        title: "Stadiums and venues either side of the Severn",
        detail:
          "Matchdays and other venue dates in South Wales and the South West are briefed per stadium or hall. Cardiff and Bristol are separate posts. Concourse support, spectator services, stewarding and turnaround are named as those tasks. This is not hotel or restaurant staffing, and one region's fixture list does not staff the other.",
      },
      {
        title: "Non-clinical hospital roles",
        detail:
          "Porters, domestic and hygiene staff, ward hosts and medical receptionists can be requested for hospitals in Wales and the South West. Clinical care for a hospital in England, including the South West, is a separate brief. A hospital in Wales is not that brief. No health board, NHS trust or framework contract is claimed. The hospital postcode still has to be on the brief.",
      },
      {
        title: "Infrastructure labour",
        detail:
          "Road, rail and other civil phases are booked as the site, the phase and the card that induction accepts. Stalwyn does not claim a place on an infrastructure framework. A Bristol postcode does not cover a site in Devon or Cornwall, and a South Wales site does not cover either.",
      },
    ],
    briefing: [
      {
        title: "Say which side of the Severn",
        detail:
          "Wales and the South West is the page, not the site. Write South Wales or the South West only together with the postcode, so the crossing is visible in the journey.",
      },
      {
        title: "There is no Cardiff or Bristol office",
        detail:
          "Leeds is the only office. We do not claim a branch, a yard or a standing team in Cardiff, Newport, Bristol, Plymouth or anywhere else on this page.",
      },
      {
        title: "A Bristol postcode does not cover Devon or Cornwall",
        detail:
          "If the phase is further west, send that postcode. Do not extend a Bristol or M4 brief down the peninsula and assume the same people can reach it.",
      },
    ],
  },
];

function validateLocations(list: Region[]) {
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  const slugs = new Set<string>();
  const h1s = new Set<string>();
  const pointTitles = new Set<string>();
  const expected = [
    "london-south-east",
    "midlands",
    "north-west",
    "yorkshire-north-east",
    "scotland",
    "wales-south-west",
  ];

  if (list.length !== expected.length) {
    throw new Error(`Expected ${expected.length} regions, found ${list.length}`);
  }

  for (const region of list) {
    if (slugs.has(region.slug)) throw new Error(`Duplicate slug ${region.slug}`);
    slugs.add(region.slug);
    if (region.path !== `/locations/${region.slug}`) {
      throw new Error(`Path mismatch for ${region.slug}`);
    }
    if (region.metaTitle.length >= 60) {
      throw new Error(`${region.slug} title is ${region.metaTitle.length} characters`);
    }
    if (region.metaDescription.length >= 155) {
      throw new Error(`${region.slug} description is ${region.metaDescription.length} characters`);
    }
    if (titles.has(region.metaTitle)) throw new Error(`Duplicate title: ${region.metaTitle}`);
    if (descriptions.has(region.metaDescription)) {
      throw new Error(`Duplicate description on ${region.slug}`);
    }
    titles.add(region.metaTitle);
    descriptions.add(region.metaDescription);
    if (h1s.has(region.h1)) throw new Error(`Duplicate h1: ${region.h1}`);
    h1s.add(region.h1);
    if (region.context.length < 4) throw new Error(`${region.slug} needs regional context`);
    if (region.briefing.length < 3) throw new Error(`${region.slug} needs briefing notes`);
    for (const point of [...region.context, ...region.briefing]) {
      if (pointTitles.has(point.title)) throw new Error(`Duplicate point title: ${point.title}`);
      pointTitles.add(point.title);
      if (!point.detail.trim()) throw new Error(`Empty detail on ${region.slug}: ${point.title}`);
    }
  }

  for (const slug of expected) {
    if (!slugs.has(slug)) throw new Error(`Missing region ${slug}`);
  }
}

validateLocations(locations);

export function getRegion(slug: string) {
  return locations.find((region) => region.slug === slug);
}

export function otherRegions(region: Region) {
  return locations.filter((item) => item.slug !== region.slug);
}
