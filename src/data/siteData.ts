import {
  FaqItem,
  PageId,
  PageMeta,
  ProjectCaseStudy,
  ServiceItem,
  TeamMember,
  TestimonialItem,
} from '../types';
import heroWaterImg from '../assets/images/hero_clean_water_1795850280746.jpg';
import serviceInstallationImg from '../assets/images/service_installation_1795850281856.jpg';
import waterClarityImg from '../assets/images/about_water_clarity_1795850288899.jpg';

export const ASSETS = {
  heroWater: heroWaterImg,
  serviceInstallation: serviceInstallationImg,
  waterClarity: waterClarityImg,
} as const;

export const PAGE_METADATA: Record<PageId, PageMeta> = {
  home: {
    title: 'Water Softner – Clean Water Installation, Maintenance & Repair',
    description:
      'Clean Water engineered for residential homes and commercial facilities. Certified water softener installation, routine maintenance, resin media replacement, and valve or tank repairs.',
  },
  services: {
    title: 'Services | Water Softner – Installation, Maintenance & Re-Bedding',
    description:
      'Explore our four core water treatment services: custom softener installation, preventative maintenance programs, 10% cross-linked resin media replacement, and valve or tank repairs.',
  },
  projects: {
    title: 'Projects & Case Studies | Water Softner – Proven Scale Reduction',
    description:
      'Review documented residential and commercial water softening projects with verified hardness reduction (GPG), flow rate sizing, and annual salt efficiency savings.',
  },
  about: {
    title: 'About Water Softner | Clean Water Engineering & Certified Specialists',
    description:
      'Meet our WQA-certified water treatment technicians and learn how Water Softner delivers reliable plumbing protection and clean softened water across the region.',
  },
  faq: {
    title: 'Frequently Asked Questions | Water Softner Technical Support',
    description:
      'Answers to common questions about water softener sizing, salt bridging, cation exchange resin lifespan, control valve rebuilds, and maintenance schedules.',
  },
  contact: {
    title: 'Book Service & Water Assessment | Water Softner',
    description:
      'Schedule a water hardness test, routine maintenance check, resin replacement, or emergency valve repair with our certified Water Softner service team.',
  },
};

export const COMPANY_METRICS = [
  {
    value: '18,400+',
    label: 'Systems Installed & Serviced',
    detail: 'Across residential estates & commercial plants since 2009',
  },
  {
    value: '< 0.5 GPG',
    label: 'Treated Hardness Standard',
    detail: 'Verified via post-service titration before sign-off',
  },
  {
    value: '34%',
    label: 'Average Salt Reduction',
    detail: 'Achieved by upgrading timed units to metered brining',
  },
  {
    value: '4-Hour',
    label: 'Priority Dispatch Window',
    detail: 'Same-day response for commercial valve & bypass leaks',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'installation',
    number: '01',
    title: 'Water Softener Installation',
    shortTitle: 'Installation',
    sector: 'both',
    summary:
      'Precision-sized residential and duplex commercial water softening systems plumbed with full-port brass bypass manifolds and code-compliant air-gap drains.',
    description:
      'Every installation begins with an on-site water chemistry profile measuring calcium carbonate hardness (GPG), ferrous iron, chlorine residual, and peak fixture flow rate (GPM). We size fiberglass mineral vessels and metered demand-initiated control valves so your system operates at peak salt efficiency without pressure drop.',
    deliverables: [
      'Complete raw water titration for hardness, TDS, pH, iron, and free chlorine',
      'Type-L copper or expansion PEX manifold integration with full-port ball bypass',
      'Pressure gauge taps upstream and downstream for rapid diagnostic checks',
      'Code-compliant drain line routing with air-gap fitting and brine safety float',
      'Full commissioning, hardness verification, and owner orientation',
    ],
    specs: [
      { label: 'Capacity Range', value: '32,000 – 450,000 Grains' },
      { label: 'Continuous Flow', value: '12 – 85 GPM' },
      { label: 'Operating Pressure', value: '30 – 100 PSI' },
      { label: 'Control Platform', value: 'Demand-Metered Digital' },
    ],
    imageSrc: ASSETS.serviceInstallation,
    imageAlt:
      'Twin dark-teal water softener tanks plumbed with soldered copper manifold piping and brass pressure gauges',
    turnaround: 'Single-day installation (4–6 hours)',
    warranty: '10-year vessel & 5-year valve warranty',
  },
  {
    id: 'maintenance',
    number: '02',
    title: 'Routine Maintenance Programs',
    shortTitle: 'Maintenance',
    sector: 'both',
    summary:
      'Scheduled semi-annual and quarterly preventative service that eliminates salt bridging, fouled injectors, and hardness bleed-through before scale damages boilers or appliances.',
    description:
      'Even premium ion-exchange units drift out of calibration over time due to municipal sediment, salt mushing, and chlorine oxidation. Our structured preventative maintenance plans keep brine draw cycles accurate, preserve resin exchange capacity, and provide documented water-quality logs for homeowners and facility managers.',
    deliverables: [
      'Raw vs. softened water hardness testing (GPG) and chlorine residual check',
      'Brine tank inspection, salt-bridge clearing, and brine grid cleaning',
      'Injector nozzle, throat, and intake screen ultrasonic descaling',
      'Control head programming audit for peak grain-per-pound salt efficiency',
      'NSF-certified resin bed sanitization and iron-out conditioning treatment',
    ],
    specs: [
      { label: 'Residential Cadence', value: 'Every 6 or 12 Months' },
      { label: 'Commercial Cadence', value: 'Monthly or Quarterly' },
      { label: 'Service Checklist', value: '18-Point Mechanical Audit' },
      { label: 'Salt Efficiency Target', value: '3,600+ Grains / lb' },
    ],
    imageSrc: ASSETS.waterClarity,
    imageAlt:
      'Crystal-clear softened water pouring smoothly from a brushed steel tap into a spotless drinking glass',
    turnaround: '60–90 minute on-site visit',
    warranty: '90-day labor & calibration guarantee',
  },
  {
    id: 'resin-replacement',
    number: '03',
    title: 'Resin Media Replacement',
    shortTitle: 'Resin Media',
    sector: 'both',
    summary:
      'Complete vacuum extraction of degraded, chlorine-swollen, or iron-fouled ion-exchange beads and full re-bedding with high-durability 10% cross-linked cation resin.',
    description:
      'Chlorine in municipal water gradually breaks down polymer cross-links inside resin beads, turning them soft and restricting water pressure while allowing calcium scale to pass through. Rather than replacing a structurally sound mineral tank and control valve, our technicians perform a clean on-site media re-bedding that restores like-new softening performance at a fraction of full-system replacement cost.',
    deliverables: [
      'Depressurization, control valve removal, and internal distributor inspection',
      'Closed-loop extraction of exhausted resin media and spent gravel underbed',
      'Inspection and replacement of bottom distributor basket and riser O-rings',
      'Fresh washed quartz support gravel and NSF/ANSI 61 10% cross-linked resin fill',
      'Forced regeneration cycle and post-flush hardness certification (< 0.5 GPG)',
    ],
    specs: [
      { label: 'Resin Specification', value: '10% Cross-Linked Cation' },
      { label: 'Expected Media Life', value: '12 – 15 Years' },
      { label: 'Compliance Standard', value: 'NSF / ANSI 61 & 44' },
      { label: 'Pressure Drop Recovery', value: 'Up to 18 PSI Restored' },
    ],
    diagramType: 'resin-bed',
    turnaround: '2–3 hours on-site turnaround',
    warranty: '7-year resin performance guarantee',
  },
  {
    id: 'valve-tank-repairs',
    number: '04',
    title: 'Valve & Tank Repairs',
    shortTitle: 'Valve & Tank Repair',
    sector: 'both',
    summary:
      'Component-level control head rebuilds, piston and seal stack replacements, brine line servicing, and structural FRP mineral or brine tank replacements.',
    description:
      'Continuous drain running, salty water at the tap, stuck regeneration cycles, or hairline seepage at tank necks rarely require a full overhaul if diagnosed properly. Our service vans stock OEM seal kits, pistons, brine valves, turbine meters, circuit boards, and replacement pressure vessels for Clack WS1/WS2, Fleck 5600/5810/9100, and Autotrol systems.',
    deliverables: [
      'Hydraulic diagnostics for drain leaks, pressure loss, and brine draw failure',
      'OEM piston assembly, spacer/seal stack, and brine valve rebuilds',
      'Flow meter turbine cleaning, Hall-effect sensor, and PCB board replacement',
      'Structural fiberglass (FRP) mineral tank or brine cabinet swap-outs',
      'Hydrostatic leak check and full manual regeneration sequence verification',
    ],
    specs: [
      { label: 'Supported Platforms', value: 'Clack, Fleck, Autotrol' },
      { label: 'OEM Parts Stock', value: '94% First-Visit Fix Rate' },
      { label: 'Tank Burst Rating', value: '600 PSI Tested FRP' },
      { label: 'Emergency Dispatch', value: 'Same-Day Bypass & Repair' },
    ],
    diagramType: 'valve-assembly',
    turnaround: '1–3 hours diagnostic & repair',
    warranty: '2-year OEM parts & labor warranty',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'On-Site Water Chemistry Audit',
    detail:
      'We test incoming hardness (GPG), ferrous iron, pH, chlorine residual, and static/dynamic line pressure before recommending any equipment or part.',
  },
  {
    step: '02',
    title: 'Written Engineering Proposal',
    detail:
      'You receive itemized sizing calculations, grain capacity schedules, salt consumption estimates, and fixed upfront pricing with zero hidden plumbing add-ons.',
  },
  {
    step: '03',
    title: 'Certified Execution & Calibration',
    detail:
      'WQA-trained technicians install, re-bed, or rebuild using lead-free brass fittings, OEM seal stacks, and NSF-61 certified 10% cross-linked resin media.',
  },
  {
    step: '04',
    title: 'Post-Service Verification',
    detail:
      'Every job concludes with a witnessed zero-hardness titration test, leak inspection under operating pressure, and documented maintenance schedule.',
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'alder-ridge-hotel',
    title: 'Duplex Alternating Softening Plant for 140-Key Boutique Hotel',
    client: 'Alder Ridge Hospitality Group',
    location: 'Portland Metro District',
    category: 'Commercial',
    year: '2026',
    challenge:
      'Recurring calcium carbonate scaling inside three condensing domestic hot water boilers was causing quarterly descaling shutdowns and spotted laundry linens across 140 guest suites.',
    solution:
      'Engineered and commissioned a twin-alternating 300,000-grain commercial softener plant with 2-inch stainless manifold piping, continuous-flow electronic metering, and zero-downtime automatic tank switchover.',
    outcomeHeadline: 'Reduced boiler scale maintenance costs by $14,200 annually',
    metrics: [
      { label: 'Water Hardness', before: '21.5 GPG', after: '0.2 GPG' },
      { label: 'Peak Sustained Flow', before: '38 GPM (drop)', after: '72 GPM steady' },
      { label: 'Annual Salt Spend', before: '18,400 lbs', after: '11,900 lbs' },
    ],
    diagramType: 'duplex-commercial',
  },
  {
    id: 'meadowbrook-estate',
    title: 'Whole-Home Dual-Tank Installation & Copper Manifold Retrofit',
    client: 'Private Residence – 5.5 Bath Estate',
    location: 'Lake Oswego',
    category: 'Installation',
    year: '2026',
    challenge:
      'High-demand morning showers and tankless water heaters suffered severe pressure drops and chalky fixture buildup from 26 GPG well water containing 1.4 ppm dissolved iron.',
    solution:
      'Installed a 64,000-grain metered twin-tank softener paired with a dedicated sediment pre-filter, Type-L copper bypass manifold, and dual analog pressure gauges.',
    outcomeHeadline: 'Eliminated iron staining & restored 62 PSI fixture pressure',
    metrics: [
      { label: 'Water Hardness', before: '26.0 GPG', after: '0.0 GPG' },
      { label: 'Dissolved Iron', before: '1.4 ppm', after: '< 0.05 ppm' },
      { label: 'Dynamic Flow Pressure', before: '41 PSI', after: '62 PSI' },
    ],
    imageSrc: ASSETS.serviceInstallation,
    imageAlt: 'Dual-tank residential water softener installed with copper bypass piping and pressure gauges',
  },
  {
    id: 'greenleaf-roastery',
    title: 'Cation Resin Media Re-Bedding for Specialty Coffee & Culinary Lab',
    client: 'Greenleaf Artisan Roasters',
    location: 'Tacoma Waterfront',
    category: 'Resin Re-Bedding',
    year: '2025',
    challenge:
      'Nine-year-old municipal chlorine exposure caused mushy resin beads that choked espresso boiler supply lines and allowed 11 GPG hardness bleed-through.',
    solution:
      'Extracted degraded 8% resin via closed-loop vacuum, replaced a cracked bottom distributor basket, and re-bedded twin vessels with 10% cross-linked NSF-61 cation resin.',
    outcomeHeadline: 'Saved 64% vs. new equipment while restoring 15 PSI line pressure',
    metrics: [
      { label: 'Outlet Hardness', before: '11.2 GPG', after: '0.3 GPG' },
      { label: 'Pressure Drop Across Bed', before: '19 PSI', after: '3 PSI' },
      { label: 'Project Downtime', before: '2 days quoted', after: '3.5 hours actual' },
    ],
    diagramType: 'resin-bed',
  },
  {
    id: 'cascade-medical-clinic',
    title: 'Control Valve Piston Rebuild & Brine Draw Recovery',
    client: 'Cascade Dental & Sterilization Suites',
    location: 'Bellevue',
    category: 'Valve & Tank Repair',
    year: '2025',
    challenge:
      'An aging commercial Fleck 2850 control valve began running continuously to drain (wasting ~1,800 gallons/day) and failed to draw brine for autoclave feed water.',
    solution:
      'Completed same-day emergency valve disassembly, installed OEM Teflon-coated piston and spacer/seal stack, cleared a calcified venturi throat, and recalibrated metered brining.',
    outcomeHeadline: 'Stopped 54,000 gal/month water waste within 3 hours of dispatch',
    metrics: [
      { label: 'Drain Leakage', before: '1.25 GPM constant', after: '0.00 GPM' },
      { label: 'Brine Draw Vacuum', before: 'Failed (0 inHg)', after: '16 inHg normal' },
      { label: 'Autoclave Feed Hardness', before: '14.0 GPG', after: '0.1 GPG' },
    ],
    diagramType: 'valve-assembly',
  },
  {
    id: 'verbena-apartments',
    title: 'Preventative Multi-Building Maintenance Contract (48 Units)',
    client: 'Verbena Terrace Property Management',
    location: 'Vancouver',
    category: 'Commercial',
    year: '2025',
    challenge:
      'Three separate mechanical rooms experienced recurring salt bridging and unscheduled hardness spikes leading to tenant complaints and premature water heater failures.',
    solution:
      'Enrolled all three boiler-room softeners in a quarterly preventative maintenance schedule with brine grid refurbishment, injector descaling, and metered salt optimization.',
    outcomeHeadline: '100% zero-hardness compliance across 12 consecutive monthly audits',
    metrics: [
      { label: 'Unplanned Service Calls', before: '9 / year', after: '0 / year' },
      { label: 'Salt Usage Reduction', before: '9,200 lbs / yr', after: '6,050 lbs / yr' },
      { label: 'Water Heater Lifespan', before: '5.5 yrs avg', after: '10+ yrs projected' },
    ],
    imageSrc: ASSETS.waterClarity,
    imageAlt: 'Spotless clarified water flowing cleanly from modern brushed steel faucet',
  },
  {
    id: 'cedar-hill-townhomes',
    title: 'Cracked FRP Mineral Vessel Replacement & Valve Transfer',
    client: 'Cedar Hill Residential HOA',
    location: 'Beaverton',
    category: 'Valve & Tank Repair',
    year: '2026',
    challenge:
      'An unheated garage freeze caused a pinhole leak along the upper fiberglass seam of a 10x54 mineral tank while the digital Clack WS1 valve remained completely functional.',
    solution:
      'Isolated the unit via bypass, salvaged and sanitized the existing WS1 control head, installed a new 600-PSI burst-rated structural FRP vessel with fresh 10% resin, and insulated adjacent lines.',
    outcomeHeadline: 'Restored full softening capacity on the same day with 10-year tank coverage',
    metrics: [
      { label: 'Vessel Integrity', before: 'Seam weeping', after: '150 PSI tested' },
      { label: 'Reuse Savings', before: '$3,100 full swap', after: '$1,480 tank & media' },
      { label: 'Treated Water Clarity', before: 'Bypassed (18 GPG)', after: '0.2 GPG verified' },
    ],
    imageSrc: ASSETS.heroWater,
    imageAlt: 'Clean purified water flowing through contemporary architectural space',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Installation',
    question: 'How do you determine the right water softener grain capacity for my property?',
    answer:
      'We calculate daily softening demand by multiplying occupant count (or commercial fixture usage in gallons per day) by your measured water hardness in Grains Per Gallon (GPG), adding a 3–4 GPG compensation factor per ppm of dissolved iron. We size the mineral tank so regeneration occurs roughly once every 5 to 7 days—preventing resin channeling while maximizing salt efficiency.',
  },
  {
    id: 'faq-2',
    category: 'Installation',
    question: 'Does a new installation require shutting off water to the entire building?',
    answer:
      'Yes, only briefly during the bypass manifold tie-in—typically 45 to 75 minutes for residential installations. Once the full-port bypass valve is soldered or crimped in place, full water service is immediately restored to the building while we finish tank assembly, drain routing, and programming.',
  },
  {
    id: 'faq-3',
    category: 'Installation',
    question: 'Should exterior hose bibs and kitchen drinking taps be softened or bypassed?',
    answer:
      'We always bypass outdoor irrigation and exterior spigots when piping access allows so you never waste salt watering lawns. For kitchen drinking water, softened water is safe for most people, though many clients pair their softener with an under-sink carbon or reverse osmosis tap for crisp, sodium-free drinking water.',
  },
  {
    id: 'faq-4',
    category: 'Maintenance',
    question: 'What is included in a routine preventative maintenance visit?',
    answer:
      'Every routine visit includes an 18-point inspection: raw and treated hardness titration (GPG), chlorine and iron screening, breaking up any brine tank salt bridges, cleaning the injector nozzle and venturi screen, inspecting piston seals for bypass seepage, verifying meter turbine accuracy, sanitizing the resin bed, and optimizing regeneration reserve settings.',
  },
  {
    id: 'faq-5',
    category: 'Maintenance',
    question: 'What kind of salt should I use, and how full should I keep the brine tank?',
    answer:
      'Use high-purity evaporated salt pellets (99.8% pure sodium chloride) or potassium chloride pellets rather than rock salt, which leaves insoluble clay sediment. Keep the brine tank between one-third and two-thirds full—overfilling all the way to the rim encourages humidity-driven salt bridges that block brine formation.',
  },
  {
    id: 'faq-6',
    category: 'Resin Media',
    question: 'How do I know if my water softener needs resin media replacement instead of a new unit?',
    answer:
      'Common signs of exhausted resin include noticeably lower hot-water pressure throughout the house, soap scum returning despite normal salt consumption, tiny amber beads appearing in faucet aerators, or resin age exceeding 10 years on chlorinated city water. If your fiberglass tank and metered control valve are sound, re-bedding saves 45% to 65% compared to full system replacement.',
  },
  {
    id: 'faq-7',
    category: 'Resin Media',
    question: 'Why do you use 10% cross-linked cation resin instead of standard 8% resin?',
    answer:
      'Municipal utilities treat drinking water with chlorine or chloramines, which chemically attack the divinylbenzene bonds holding resin beads together. Upgrading to 10% cross-linked cation resin dramatically resists oxidative swelling, maintains lower pressure drop across the bed, and extends media service life from 7–9 years to 12–15 years.',
  },
  {
    id: 'faq-8',
    category: 'Valve & Tank Repairs',
    question: 'My softener is running water continuously to the drain. Can the valve be repaired?',
    answer:
      'In over 90% of cases, continuous drain flow is caused by worn internal piston seals, a scratched valve piston, or debris lodged inside the seal spacer stack. Our technicians carry OEM Clack, Fleck, and Autotrol seal and piston rebuild kits to repair the control head on the first visit without replacing the mineral tank.',
  },
  {
    id: 'faq-9',
    category: 'Valve & Tank Repairs',
    question: 'Why is my brine tank overflowing with water?',
    answer:
      'An overflowing brine tank usually points to a clogged injector/venturi screen, a kinked or blocked drain line, an air leak in the brine line compression nut, or a sticking brine refill float valve. We isolate the exact hydraulic cause, clear or replace the faulty component, and cycle the brine draw to confirm proper vacuum.',
  },
  {
    id: 'faq-10',
    category: 'Valve & Tank Repairs',
    question: 'Can a leaking fiberglass mineral tank be patched or must it be replaced?',
    answer:
      'Pressurized fiberglass (FRP) mineral vessels cannot be safely patched with epoxy because municipal line pressure fluctuates continuously between 45 and 80+ PSI. However, we can transfer your working digital control valve onto a brand-new NSF-certified FRP vessel with fresh resin media, keeping costs controlled and restoring a 10-year tank warranty.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't-1',
    quote:
      'Our three condensing water heaters were scaling up every six months despite an older timer-based softener. Water Softner engineered a duplex alternating system that dropped our hardness from 21.5 GPG to 0.2 GPG and cut our annual boiler descaling bills by more than $14,000.',
    author: 'Martin Delgado',
    role: 'Director of Facilities Engineering',
    organization: 'Alder Ridge Hospitality Group',
    serviceContext: 'Commercial Duplex Installation',
  },
  {
    id: 't-2',
    quote:
      'Two other companies told us we had to spend $4,000 replacing our entire basement unit because our shower pressure dropped. Water Softner diagnosed chlorine-swollen resin, re-bedded our existing Clack vessel with 10% cross-linked media in three hours, and restored 60 PSI immediately.',
    author: 'Hannah Lindholm',
    role: 'Homeowner & Architect',
    organization: 'Lake Oswego Residence',
    serviceContext: 'Resin Media Replacement',
  },
  {
    id: 't-3',
    quote:
      'When our commercial softener valve locked open and began dumping water down the floor drain before morning service, their technician arrived within three hours, rebuilt the Fleck piston stack from van stock, and verified zero hardness before leaving.',
    author: 'Dr. David Okafor',
    role: 'Managing Partner',
    organization: 'Cascade Dental & Sterilization Suites',
    serviceContext: 'Emergency Control Valve Repair',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'tm-1',
    name: 'Arthur Brennan, CWS',
    role: 'Principal Water Treatment Engineer',
    credential: 'WQA Certified Water Specialist · 19 Years Experience',
    experience: 'Commercial Hydraulics & Duplex Sizing',
    bio: 'Leads commercial plant engineering, boiler pre-treatment sizing, and municipal water chemistry diagnostics across multi-family and hospitality facilities.',
  },
  {
    id: 'tm-2',
    name: 'Elena Rostova, CI',
    role: 'Director of Field Service & Maintenance',
    credential: 'WQA Certified Installer · Licensed Master Technician',
    experience: 'Control Valve Diagnostics & Preventative Programs',
    bio: 'Oversees our 18-point preventative maintenance protocols, OEM Clack and Fleck rebuild standards, and residential service quality assurance.',
  },
  {
    id: 'tm-3',
    name: 'Marcus Vance',
    role: 'Lead Resin Media & Vessel Specialist',
    credential: 'NSF/ANSI 44 Compliance Lead · 12 Years Experience',
    experience: 'Ion-Exchange Re-Bedding & High-Iron Well Systems',
    bio: 'Specializes in high-efficiency resin media extraction, distributor geometry repairs, and multi-stage iron and manganese pre-conditioning.',
  },
];
