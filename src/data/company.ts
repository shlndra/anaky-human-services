export interface ServiceArea {
  id: string;
  city: string;
  state: "OH";
  displayName: string;
  county: string;
  corridor: "Greater Cleveland Metro" | "Lake Erie & I-90 East" | "Summit & I-77 South";
  routeCadence: string;
  facilityFocus: string;
}

export interface FleetUnit {
  id: string;
  name: string;
  role: string;
  description: string;
  specs: string[];
  image: string;
  imageAlt: string;
}

export interface DeliveryProtocol {
  id: string;
  title: string;
  badge: string;
  summary: string;
  highlights: string[];
}

export const COMPANY_INFO = {
  name: "Anaky Human Services Greater Cleveland",
  shortName: "Anaky Human Services",
  regionLabel: "Greater Cleveland & Northeast Ohio",
  partnerName: "Polaris Rx",
  tagline:
    "Reliable, on-time pharmaceutical & medication delivery for nursing homes and assisted living facilities across Ohio.",
  aboutSummary:
    "Anaky Human Services Greater Cleveland is a fast-growing medical logistics company providing reliable, on-time professional delivery solutions for pharmaceutical distributions, contracted with Polaris Rx.",
  complianceBadges: [
    "HIPAA Compliant Chain of Custody",
    "OSHA Certified Handling",
    "Contracted with Polaris Rx",
  ],
  contact: {
    officeDisplay: "(646) 300-4901",
    officeTel: "+16463004901",
    execDirDisplay: "(330) 242-8030",
    execDirTel: "+13302428030",
    email: "anakyhhs@gmail.com",
  },
} as const;

export const SERVICE_AREAS: ServiceArea[] = [
  {
    id: "maple-heights",
    city: "Maple Heights",
    state: "OH",
    displayName: "Maple Heights, OH",
    county: "Cuyahoga County",
    corridor: "Greater Cleveland Metro",
    routeCadence: "Daily Scheduled + STAT",
    facilityFocus: "Skilled nursing & rehab medication cycles",
  },
  {
    id: "beachwood",
    city: "Beachwood",
    state: "OH",
    displayName: "Beachwood, OH",
    county: "Cuyahoga County",
    corridor: "Greater Cleveland Metro",
    routeCadence: "Multi-Window Daily",
    facilityFocus: "Assisted living & memory care communities",
  },
  {
    id: "randall",
    city: "Randall",
    state: "OH",
    displayName: "Randall, OH",
    county: "Cuyahoga County",
    corridor: "Greater Cleveland Metro",
    routeCadence: "Daily Scheduled + STAT",
    facilityFocus: "Senior care & transitional recovery centers",
  },
  {
    id: "cleveland-heights",
    city: "Cleveland Heights",
    state: "OH",
    displayName: "Cleveland Heights, OH",
    county: "Cuyahoga County",
    corridor: "Greater Cleveland Metro",
    routeCadence: "Multi-Window Daily",
    facilityFocus: "Long-term care & residential nursing homes",
  },
  {
    id: "euclid",
    city: "Euclid",
    state: "OH",
    displayName: "Euclid, OH",
    county: "Cuyahoga County",
    corridor: "Greater Cleveland Metro",
    routeCadence: "Daily Scheduled + STAT",
    facilityFocus: "Lakefront nursing facilities & clinics",
  },
  {
    id: "geneva",
    city: "Geneva",
    state: "OH",
    displayName: "Geneva, OH",
    county: "Ashtabula County",
    corridor: "Lake Erie & I-90 East",
    routeCadence: "Dedicated I-90 Route",
    facilityFocus: "Regional assisted living & senior estates",
  },
  {
    id: "madison",
    city: "Madison",
    state: "OH",
    displayName: "Madison, OH",
    county: "Lake County",
    corridor: "Lake Erie & I-90 East",
    routeCadence: "Dedicated I-90 Route",
    facilityFocus: "Extended-care nursing & residential suites",
  },
  {
    id: "conneaut",
    city: "Conneaut",
    state: "OH",
    displayName: "Conneaut, OH",
    county: "Ashtabula County",
    corridor: "Lake Erie & I-90 East",
    routeCadence: "East Terminus Run",
    facilityFocus: "Long-term nursing & specialty pharmacy drops",
  },
  {
    id: "hudson",
    city: "Hudson",
    state: "OH",
    displayName: "Hudson, OH",
    county: "Summit County",
    corridor: "Summit & I-77 South",
    routeCadence: "Daily Scheduled + STAT",
    facilityFocus: "Assisted living & skilled nursing campuses",
  },
  {
    id: "dover",
    city: "Dover",
    state: "OH",
    displayName: "Dover, OH",
    county: "Tuscarawas County",
    corridor: "Summit & I-77 South",
    routeCadence: "I-77 Corridor Dispatch",
    facilityFocus: "Multi-facility LTC medication replenishment",
  },
  {
    id: "new-philadelphia",
    city: "New Philadelphia",
    state: "OH",
    displayName: "New Philadelphia, OH",
    county: "Tuscarawas County",
    corridor: "Summit & I-77 South",
    routeCadence: "I-77 South Terminus",
    facilityFocus: "Nursing homes & residential care networks",
  },
];

export const DELIVERY_PROTOCOLS: DeliveryProtocol[] = [
  {
    id: "scheduled-cycles",
    title: "Scheduled Daily Medication Cycles",
    badge: "LTC Core",
    summary:
      "Predictable morning, afternoon, and evening cycle drops synchronized with Polaris Rx pharmacy fulfillment and facility med-pass schedules.",
    highlights: [
      "Color-coded sealed courier bags & multi-drawer locked totes",
      "Direct nurse-station handoff with digital timestamp signature",
      "Consistent route drivers familiar with facility receiving docks",
    ],
  },
  {
    id: "stat-urgent",
    title: "STAT & New-Admission Urgent Runs",
    badge: "Rapid Dispatch",
    summary:
      "Time-critical antibiotic, pain management, and weekend admission medication deliveries dispatched swiftly across Northeast & East-Central Ohio.",
    highlights: [
      "Direct line to dispatch office & Executive Director oversight",
      "Priority routing along I-90, I-271, I-480, Route 8, and I-77",
      "Real-time delivery confirmation back to pharmacy & nurse lead",
    ],
  },
  {
    id: "hipaa-osha",
    title: "HIPAA & OSHA Chain-of-Custody",
    badge: "Full Compliance",
    summary:
      "Every parcel moves inside tamper-evident sealed bins and insulated pouches handled strictly by trained, HIPAA- and OSHA-compliant couriers.",
    highlights: [
      "Green tamper-evident tote seals & concealed patient manifests",
      "Climate-stabilized interior cargo bays for sensitive prescriptions",
      "OSHA-compliant spill kits, PPE gloves, and bio-safe protocols",
    ],
  },
];

export const FLEET_UNITS: FleetUnit[] = [
  {
    id: "sprinter-route-van",
    name: "High-Roof Medical Route Sprinter",
    role: "Multi-Facility Scheduled LTC Fleet",
    description:
      "Climate-controlled cargo shelving built for high-volume nursing home cycle totes, locked drawer bins, and multi-stop Polaris Rx distribution corridors.",
    specs: [
      "Branded Anaky Human Services Greater Cleveland livery",
      "Non-slip racking for locked tamper-evident totes",
      "Dedicated Greater Cleveland & I-77 / I-90 corridor runs",
    ],
    image: "/images/hero-fleet-van.jpg",
    imageAlt:
      "Anaky Human Services Greater Cleveland branded white medical courier van arriving at an Ohio nursing facility",
  },
  {
    id: "stat-response-crossover",
    name: "Rapid-Response STAT Hybrid Fleet",
    role: "Agile Urgent & Assisted Living Dispatch",
    description:
      "Fuel-efficient medical courier crossovers engineered for rapid STAT medication drops, late-evening admissions, and tight residential facility driveways.",
    specs: [
      "Full Anaky circular emblem door branding",
      "Insulated HIPAA courier pouches for cold-chain sensitivity",
      "Fast dispatch across all 11 Ohio service cities",
    ],
    image: "/images/fleet-corridor-lineup.jpg",
    imageAlt:
      "Anaky Human Services Greater Cleveland medical courier SUV and cargo van fleet with green-and-blue emblem branding",
  },
];

export const COMPLIANCE_PILLARS = [
  {
    code: "HIPAA",
    title: "Strict Patient Privacy & Manifest Security",
    detail:
      "Sealed outer courier bags and locked multi-drawer pharmacy totes shield resident health information from pharmacy staging through nurse-station sign-off.",
  },
  {
    code: "OSHA",
    title: "Certified Safe Medical Handling",
    detail:
      "Couriers train on OSHA safe-transport standards, glove hygiene, containment protocols, and clean cargo sanitation for every medication run.",
  },
  {
    code: "POLARIS RX",
    title: "Contracted Ohio Pharmacy Logistics Partner",
    detail:
      "Operational workflows aligned directly with Polaris Rx fulfillment windows so skilled nursing and assisted living facilities never wait on critical meds.",
  },
  {
    code: "11 CITIES",
    title: "Dedicated Greater Cleveland to Tuscarawas Reach",
    detail:
      "Unified corridor coverage linking Cuyahoga, Lake, Ashtabula, Summit, and Tuscarawas counties under one accountable dispatch desk.",
  },
] as const;
