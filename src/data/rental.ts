import type { MediaKey } from "./media";

export interface RentalTier {
  id: string;
  duration: string;
  badge?: string;
  headline: string;
  description: string;
}

export interface RentalFleetGroup {
  id: string;
  title: string;
  subtitle: string;
  machines: string[];
  notes: string;
  imageKey: MediaKey;
  whatsappPrompt: string;
}

export interface RentalStep {
  step: string;
  title: string;
  description: string;
}

export const rentalTiers: RentalTier[] = [
  {
    id: "daily",
    duration: "Daily Rental",
    headline: "Short-Term & Spot Jobs",
    description:
      "Ideal for quick floor touch-ups, small residential or retail spaces, perimeter edge grinding, and urgent spot repairs.",
  },
  {
    id: "weekly",
    duration: "Weekly Rental",
    badge: "Save 20%",
    headline: "Multi-Day Surface Prep",
    description:
      "Built for medium-scale coating removal, concrete profiling, epoxy preparation, and multi-day polishing works.",
  },
  {
    id: "monthly",
    duration: "Monthly Rental",
    badge: "Save 40%",
    headline: "Industrial & Long Schedules",
    description:
      "Maximum cost savings for large industrial warehouses, factory floor overhauls, carpark projects, and ongoing site schedules.",
  },
];

export const rentalFleetGroups: RentalFleetGroup[] = [
  {
    id: "surface-prep",
    title: "Surface Preparation & Polishing Fleet",
    subtitle: "Grinders · Scarifiers · Scrapers · Shot Blasters · Cutters",
    machines: [
      "3-Head & 4-Head Planetary Grinders (CFS-N70, N85, C86, CRZ-650, KY-640, KYQ-688, TM-520, PG-600)",
      "Single & Two-Head Grinders (LINAX K-30ENI / ENIII / ENVIII / K-30N / K-60E)",
      "Edge Grinders (GD-250 / K-200ENV)",
      "Floor Scarifiers (ZFS-200P, ZFS-200EV, F-22P, F-22E, ZFS-300EH)",
      "Floor Scrapers / Strippers (MKX-JHS, LINAX VS-3E II, XTS-VSHD)",
      "Heavy-Duty Concrete Cutters (FM 500, FM 600) & Shot Blasters",
    ],
    notes:
      "Diamond cutters, PCD tools, blades, and scarifier flail cutters are matched separately to your floor condition and power supply.",
    imageKey: "floorGrinder",
    whatsappPrompt:
      "Hi Litec, I would like to check rental availability and rates for Floor Surface Preparation machinery.",
  },
  {
    id: "concrete-finishing",
    title: "Concrete Finishing Fleet",
    subtitle: "Walk-Behind & Ride-On Power Trowels",
    machines: [
      "CTE-436 Walk-Behind Power Trowel (Honda Petrol Engine — Light-Duty)",
      "CTE-836 Ride-On Power Trowel (Honda Petrol Engine — Heavy-Duty Twin Rotor)",
    ],
    notes:
      "Supplied fully serviced and pre-checked before dispatch. Finishing blades or pans can be quoted alongside your rental.",
    imageKey: "walkBehindTrowel",
    whatsappPrompt:
      "Hi Litec, I would like to check rental rates for Walk-Behind / Ride-On Power Trowels.",
  },
  {
    id: "dust-extraction",
    title: "Dust Extraction Fleet",
    subtitle: "Industrial & HEPA Dust Collectors",
    machines: [
      "LINAX L-1 Compact Dust Collector (Light-Duty)",
      "LINAX V-2 Dual Head Dust Collector (Medium-Duty)",
      "DASHCLEAN H-26 & G-32 HEPA Dust Extractors",
      "LINAX LV-4 & LTC-D41 High-Airflow Dust Collectors",
    ],
    notes:
      "Matched to your grinder or scarifier hose diameter and airflow requirements. S-wand, floor nozzle, and dust hose included; dust bags supplied separately.",
    imageKey: "dustCollector",
    whatsappPrompt:
      "Hi Litec, I would like to rent an Industrial Dust Collector matched to my flooring work.",
  },
];

export const rentalLogistics = [
  {
    title: "Showroom / Warehouse Self-Pickup (RM0 Delivery)",
    description:
      "Collect directly from our Puchong HQ or branch warehouse at zero delivery cost. Request a complimentary technician walkthrough and operating briefing before you load up.",
  },
  {
    title: "Nationwide Delivery & Free On-Site Operator Training",
    description:
      "Across Selangor or outstation states, we deliver directly to your project site (transport quoted by distance). Every technician-delivered rental includes on-site setup, live demo, and operator briefing.",
  },
  {
    title: "On-Site Breakdown & Replacement Unit Support",
    description:
      "If an operational issue occurs during your rental period, our technician deploys to inspect and repair on-site. If a quick fix is not possible, we swap it with a comparable available unit so your floor crew keeps moving.",
  },
];

export const rentalSteps: RentalStep[] = [
  {
    step: "01",
    title: "Share Your Job Details",
    description:
      "Send us your floor condition (bare concrete, epoxy, PU, vinyl, or screed), floor area (sq ft / m²), site power supply (single-phase 240V or 3-phase 415V), and target finish.",
  },
  {
    step: "02",
    title: "Get Matched & Quoted",
    description:
      "Our team recommends the right machine model, diamond tooling or cutters, dust collector pairing, and best Daily, Weekly (20% off), or Monthly (40% off) rental package.",
  },
  {
    step: "03",
    title: "Choose Pickup or Delivery",
    description:
      "Self-collect from our warehouse with a pre-load walkthrough, or schedule lorry delivery with technician setup and on-site operator training.",
  },
  {
    step: "04",
    title: "Run With Technical Standby",
    description:
      "Execute your project with technical helpline access, ready consumable restocks, and breakdown swap support until rental return.",
  },
];
