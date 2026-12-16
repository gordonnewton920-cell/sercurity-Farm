export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'team'
  | 'careers'
  | 'contact'
  | 'privacy'
  | 'terms';

export interface SecurityService {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  scope: string[];
  deploymentContext: string;
  imageUrl?: string;
  imageAlt?: string;
}

export interface TeamRoleGroup {
  id: string;
  title: string;
  subtitle: string;
  placeholderLead: string;
  description: string;
  responsibilities: string[];
  imageUrl: string;
  imageAlt: string;
}

export interface CareerOpening {
  id: string;
  title: string;
  department: string;
  type: string;
  location: string;
  summary: string;
}

export const COMPANY_PROFILE = {
  brandName: 'Vanguard Security Group',
  shortName: 'Vanguard Security',
  tagline: 'Your Safety, Our Priority.',
  phonePlaceholder: '[+00 (0) 000 000 0000 — Edit Phone]',
  emergencyPhonePlaceholder: '[+00 (0) 000 000 0999 — 24/7 Control Desk]',
  whatsappNumberRaw: '00000000000',
  emailPlaceholder: '[enquiries@yourcompany.com — Edit Email]',
  careersEmailPlaceholder: '[recruitment@yourcompany.com — Edit Email]',
  addressPlaceholder: '[Suite / Floor, Street Address, City, Postal Code — Edit Office Address]',
  registrationPlaceholder: '[Company Registration Number — Add Verified ID]',
  licencePlaceholder: '[Security Authority / Regulator Licence No. — Add Verified Licence]',
  accreditationPlaceholder: '[Quality / Compliance Standards — Add Verified Certifications]',
  // Illustrative default center for the interactive office map component; update to verified office coordinates.
  mapCenter: { lat: 51.5074, lng: -0.1278 },
};

export const HERO_MEDIA = {
  url: '/src/assets/images/security_hero_guards_1797408747614.jpg',
  alt: 'Two uniformed private security officers standing outside an illuminated corporate headquarters at twilight',
};

export const SECURITY_SERVICES: SecurityService[] = [
  {
    id: 'manned-guarding',
    number: '01',
    title: 'Manned Security Guard Services',
    shortDesc:
      'Disciplined, uniformed officers providing visible deterrence, perimeter patrols, and rapid on-site incident response.',
    fullDesc:
      'Our manned guarding teams form the front line of physical protection. Officers are briefed on site-specific post orders, visitor protocols, and conflict de-escalation so your premises remain orderly and protected around the clock.',
    scope: [
      '24/7 static posts and scheduled foot patrols',
      'Visitor verification, sign-in logging, and badge issuance',
      'Opening and closing lock-up procedures',
      'Detailed digital shift handover and incident reports',
    ],
    deploymentContext: 'Corporate headquarters, gated estates, industrial yards, and public venues',
    imageUrl: '/src/assets/images/security_hero_guards_1797408747614.jpg',
    imageAlt: 'Uniformed security guards stationed outside a glass commercial building',
  },
  {
    id: 'corporate-office',
    number: '02',
    title: 'Corporate and Office Security',
    shortDesc:
      'Front-of-house concierge officers combining polished corporate hospitality with discreet lobby and floor security.',
    fullDesc:
      'Modern office environments require security staff who represent your corporate standard while upholding strict access discipline. Our reception security officers manage lobby traffic, contractor sign-in, and executive floor access smoothly.',
    scope: [
      'Front-desk security concierge and reception screening',
      'Contractor, courier, and loading-bay supervision',
      'Fire warden and emergency evacuation coordination',
      'After-hours floor sweeps and asset checks',
    ],
    deploymentContext: 'Multi-tenant office towers, financial institutions, and regional headquarters',
    imageUrl: '/src/assets/images/security_patrol_officer_1797408748697.jpg',
    imageAlt: 'Corporate security officer checking an access control turnstile inside a modern office atrium',
  },
  {
    id: 'residential',
    number: '03',
    title: 'Residential Security',
    shortDesc:
      'Discreet gatehouse staffing, neighborhood mobile patrols, and private estate protection tailored for residents.',
    fullDesc:
      'Protecting private residences and managed apartment communities demands vigilance paired with tact and respect for privacy. Our residential teams secure entry gates, monitor perimeter feeds, and assist residents day and night.',
    scope: [
      '24/7 concierge and residential gatehouse control',
      'Marked or unmarked mobile neighbourhood patrols',
      'Parcel, service-vendor, and guest verification',
      'Vacant property checks and keyholding management',
    ],
    deploymentContext: 'Private residences, gated developments, and luxury residential buildings',
  },
  {
    id: 'commercial',
    number: '04',
    title: 'Commercial Security',
    shortDesc:
      'Loss prevention, logistics yard control, and out-of-hours site guarding for retail, warehousing, and industry.',
    fullDesc:
      'Commercial sites face inventory shrinkage, unauthorized vehicle entry, and after-hours trespass risks. We deploy commercial officers trained in gatehouse manifest checks, retail floor deterrence, and perimeter integrity.',
    scope: [
      'Logistics gatehouse and vehicle seal inspections',
      'Retail floor deterrence and loss-prevention support',
      'Construction and warehouse perimeter guarding',
      'Equipment and high-value stock protection',
    ],
    deploymentContext: 'Retail centers, distribution hubs, manufacturing facilities, and business parks',
  },
  {
    id: 'event-crowd',
    number: '05',
    title: 'Event Security and Crowd Control',
    shortDesc:
      'Structured crowd management, ticket and credential screening, and stage/VIP perimeter control for safe gatherings.',
    fullDesc:
      'Successful conferences, galas, and public events depend on calm, proactive crowd management. Our event supervisors coordinate ingress flow, bag checks, emergency lane clearance, and rapid response without disrupting guest experience.',
    scope: [
      'Pre-event venue walkthroughs and crowd-flow planning',
      'Perimeter screening, credential checks, and stewarding',
      'VIP area control and backstage access enforcement',
      'Liaison with local emergency and medical services',
    ],
    deploymentContext: 'Corporate summits, exhibitions, private galas, and sporting or cultural venues',
    imageUrl: '/src/assets/images/security_event_access_1797408748276.jpg',
    imageAlt: 'Event security supervisors managing credential check-in at a conference venue',
  },
  {
    id: 'cctv-monitoring',
    number: '06',
    title: 'CCTV Surveillance and Monitoring',
    shortDesc:
      'Continuous remote video monitoring from our operations desk with live audio deterrence and immediate dispatch.',
    fullDesc:
      'Cameras only prevent loss when actively monitored. Our operations center operators watch perimeter feeds, verify motion alerts in real time, and coordinate mobile patrol or emergency dispatch within seconds of an anomaly.',
    scope: [
      '24/7 remote surveillance from dedicated monitoring desks',
      'Real-time alert verification to reduce false callouts',
      'System health checks and camera blind-spot reporting',
      'Time-stamped incident clips and audit logs',
    ],
    deploymentContext: 'Multi-site enterprises, remote depots, campuses, and high-value storage',
    imageUrl: '/src/assets/images/security_cctv_control_1797408747878.jpg',
    imageAlt: 'Security operations staff monitoring multi-screen CCTV consoles inside a dark navy control room',
  },
  {
    id: 'access-control',
    number: '07',
    title: 'Access Control Services',
    shortDesc:
      'Electronic turnstile management, badge administration, and strict entry-zone enforcement across sensitive zones.',
    fullDesc:
      'Controlling who enters each zone of your building protects both personnel and proprietary assets. We oversee credentialed turnstiles, biometric entry points, vehicle barriers, and visitor pre-registration workflows.',
    scope: [
      'Badge issuance, revocation, and visitor pass workflows',
      'Vehicle barrier and underground garage entry control',
      'Restricted zone escorting for server and vault rooms',
      'Access log auditing and tailgating prevention',
    ],
    deploymentContext: 'Data centers, corporate offices, laboratories, and secured government contractors',
  },
  {
    id: 'vip-protection',
    number: '08',
    title: 'VIP and Personal Protection',
    shortDesc:
      'Low-profile close protection officers, advance route planning, and secure executive transit coordination.',
    fullDesc:
      'Executives, visiting dignitaries, and high-profile individuals require seamless protection that preserves daily productivity. Our close-protection specialists conduct advance venue reconnaissance, secure transport coordination, and discreet escort.',
    scope: [
      'Advance route and venue security reconnaissance',
      'Discreet close-protection officers in business attire',
      'Secure chauffeur-coordinated arrivals and departures',
      'Itinerary risk monitoring for travel and public appearances',
    ],
    deploymentContext: 'C-suite executives, visiting speakers, diplomats, and private families',
    imageUrl: '/src/assets/images/security_executive_vip_1797408747597.jpg',
    imageAlt: 'Close protection specialist in a dark navy suit opening a black executive sedan door at dusk',
  },
  {
    id: 'alarm-response',
    number: '09',
    title: 'Alarm Response Services',
    shortDesc:
      'Dedicated keyholding and rapid mobile patrol dispatch whenever intrusion, fire, or panic alarms trigger.',
    fullDesc:
      'Sending internal staff to investigate an out-of-hours alarm exposes employees to unnecessary risk. Our mobile response units hold sealed site keys, attend triggered alarms promptly, secure breached doors, and deliver a full report before morning.',
    scope: [
      'Secure sealed keyholding and access code custody',
      'Rapid mobile patrol attendance upon alarm activation',
      'Full internal and external perimeter sweep',
      'Temporary site boarding and liaison with contractors',
    ],
    deploymentContext: 'Commercial offices, warehouses, retail branches, and private residences',
  },
  {
    id: 'consultancy-risk',
    number: '10',
    title: 'Security Consultancy and Risk Assessment',
    shortDesc:
      'Independent physical security audits, vulnerability mapping, and practical mitigation roadmaps for your facilities.',
    fullDesc:
      'Effective security starts with an objective assessment of threats, site layout, and operational procedures. Our senior consultants inspect perimeter lighting, entry choke points, staffing ratios, and emergency response plans to deliver clear recommendations.',
    scope: [
      'Comprehensive on-site physical vulnerability audits',
      'Access control, lighting, and camera placement blueprints',
      'Emergency preparedness and evacuation SOP drafting',
      'Cost-effective guarding and technology mix planning',
    ],
    deploymentContext: 'New developments, expanding enterprises, schools, and high-risk sites',
  },
];

export const WHY_CHOOSE_US = [
  {
    number: '01',
    title: 'Strict Vetting & Training Standards',
    description:
      'Every officer undergoes structured background screening, role-specific site induction, and ongoing de-escalation and first-aid refresher training before deployment.',
  },
  {
    number: '02',
    title: '24/7 Operations Desk Oversight',
    description:
      'On-site guards never operate in isolation. Our continuous operations center tracks shift check-ins, monitors CCTV feeds, and dispatches backup immediately.',
  },
  {
    number: '03',
    title: 'Transparent Reporting & Accountability',
    description:
      'Clients receive clear patrol logs, timestamped incident summaries, and direct supervisor contact without buried paperwork or opaque fees.',
  },
  {
    number: '04',
    title: 'Tailored Risk-First Deployment',
    description:
      'We inspect your property layout, operating hours, and vulnerability points before recommending staffing levels or surveillance coverage.',
  },
];

export const TESTIMONIAL_PLACEHOLDERS = [
  {
    id: 'tp-1',
    quote:
      '[Placeholder: Insert verified client feedback describing on-site officer professionalism, response reliability, and communication quality.]',
    clientName: '[Verified Client Contact Name]',
    role: '[Role / Title]',
    organization: '[Client Organization]',
  },
  {
    id: 'tp-2',
    quote:
      '[Placeholder: Insert verified corporate or residential client testimonial detailing access control or event security outcomes.]',
    clientName: '[Verified Client Contact Name]',
    role: '[Role / Title]',
    organization: '[Client Organization]',
  },
  {
    id: 'tp-3',
    quote:
      '[Placeholder: Insert verified client review highlighting 24/7 alarm response and CCTV monitoring support.]',
    clientName: '[Verified Client Contact Name]',
    role: '[Role / Title]',
    organization: '[Client Organization]',
  },
];

export const TEAM_GROUPS: TeamRoleGroup[] = [
  {
    id: 'management',
    title: 'Management Team',
    subtitle: 'Executive Leadership & Risk Governance',
    placeholderLead: '[Managing Director & Head of Risk — Edit Name]',
    description:
      'Our management team oversees client partnerships, regulatory compliance, contract governance, and strategic risk consultancy across all regional accounts.',
    responsibilities: [
      'Account governance and quarterly security performance reviews',
      'Regulatory compliance, vetting policy, and insurance oversight',
      'Senior-level threat assessments and emergency continuity planning',
    ],
    imageUrl: '/src/assets/images/security_team_supervisors_1797408750371.jpg',
    imageAlt: 'Security management team and supervisors reviewing site floor plans in a briefing room',
  },
  {
    id: 'supervisors',
    title: 'Field Supervisors',
    subtitle: 'Site Inspections & Shift Quality Control',
    placeholderLead: '[Regional Operations Supervisors — Edit Names]',
    description:
      'Mobile field supervisors conduct unannounced site inspections, lead shift briefings, verify uniform and post-order standards, and act as the immediate escalation point for clients.',
    responsibilities: [
      'Unannounced day and night site quality audits',
      'New-site mobilization and bespoke post-order training',
      'Direct liaison with property and facility managers',
    ],
    imageUrl: '/src/assets/images/security_event_access_1797408748276.jpg',
    imageAlt: 'Field security supervisors overseeing guest credential screening at a major event',
  },
  {
    id: 'operations',
    title: 'Security Operations Personnel',
    subtitle: '24/7 Control Room & Dispatch Desk',
    placeholderLead: '[Control Room Duty Managers — Edit Names]',
    description:
      'Working around the clock from our monitoring hub, operations specialists verify officer welfare check-ins, analyze live CCTV feeds, and coordinate mobile alarm response units.',
    responsibilities: [
      'Continuous lone-worker welfare and shift attendance monitoring',
      'Live CCTV alarm verification and audio challenge intervention',
      'Rapid dispatch coordination for keyholding and incident backup',
    ],
    imageUrl: '/src/assets/images/security_cctv_control_1797408747878.jpg',
    imageAlt: 'Security operations personnel monitoring multi-screen surveillance feeds in the control center',
  },
  {
    id: 'guards',
    title: 'Security Guards & Close Protection',
    subtitle: 'Frontline Physical Deterrence & Concierge',
    placeholderLead: '[Uniformed Guarding & VIP Protection Units]',
    description:
      'Selected for composure, situational awareness, and clear communication, our frontline officers protect corporate offices, commercial estates, private residences, events, and VIP principals.',
    responsibilities: [
      'Polished front-of-house access control and visitor screening',
      'Visible perimeter deterrence and scheduled checkpoint patrols',
      'Calm conflict de-escalation and first-response readiness',
    ],
    imageUrl: '/src/assets/images/security_patrol_officer_1797408748697.jpg',
    imageAlt: 'Uniformed security officer inspecting an electronic access turnstile in a corporate atrium',
  },
];

export const CAREER_OPENINGS: CareerOpening[] = [
  {
    id: 'role-guard',
    title: 'Licensed Security Officer (Day / Night Shifts)',
    department: 'Frontline Guarding',
    type: 'Full-Time / Part-Time',
    location: 'Corporate & Commercial Sites',
    summary:
      'Manage site access control, visitor registration, perimeter patrols, and digital incident reporting with full shift support.',
  },
  {
    id: 'role-supervisor',
    title: 'Mobile Field Supervisor',
    department: 'Field Operations',
    type: 'Full-Time',
    location: 'Regional Patrol Zone',
    summary:
      'Oversee multi-site guarding standards, conduct welfare and quality checks, and lead post-order inductions for new officers.',
  },
  {
    id: 'role-cctv',
    title: 'Control Room & CCTV Operator',
    department: 'Security Operations Center',
    type: 'Full-Time (Rotating Roster)',
    location: 'Headquarters Control Desk',
    summary:
      'Monitor client camera feeds, verify alarm activations, log dispatch events accurately, and coordinate mobile response teams.',
  },
  {
    id: 'role-vip',
    title: 'Close Protection Specialist',
    department: 'Executive Protection',
    type: 'Contract / Full-Time',
    location: 'Domestic & Travel Assignments',
    summary:
      'Deliver discreet personal protection, advance venue reconnaissance, and secure transit coordination for executive principals.',
  },
];
