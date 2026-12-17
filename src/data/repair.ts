import type { MediaKey } from "./media";

export interface RepairServiceBlock {
  id: string;
  title: string;
  summary: string;
  bullets: string[];
  imageKey: MediaKey;
}

export const repairPillars: RepairServiceBlock[] = [
  {
    id: "troubleshooting",
    title: "Machinery Repair & Troubleshooting",
    summary:
      "Fast diagnostics and workshop or on-site repair for all concrete floor preparation brands—whether your equipment was purchased from Litec or elsewhere.",
    bullets: [
      "Mechanical & Structural Repairs: Gearbox overhauls, bearing replacements, belt and pulley swaps, planetary head realignment, and chassis restoration.",
      "Electrical & Motor Servicing: Inverter / VFD fault troubleshooting, switch and control panel repairs, rewiring, and motor diagnostics for single-phase and three-phase units.",
      "Dust Collector & Vacuum Servicing: Motor replacements, suction recovery, seal replacements, and HEPA / cyclone filter assembly servicing.",
    ],
    imageKey: "workshopRepairTechs",
  },
  {
    id: "preventive",
    title: "Preventive Maintenance & Full Overhauls",
    summary:
      "Scheduled servicing that catches worn drive couplings, seals, and bearings early before a mid-pour breakdown stalls your floor crew.",
    bullets: [
      "Routine Servicing: Deep concrete-dust cleaning, gearbox oil and grease servicing, wear-part inspection, electrical safety tests, and loaded test runs.",
      "Full Refurbishment & Overhauls: Complete teardown and restoration of aging heavy-duty floor grinders, scarifiers, and power trowels back to dependable job-site output.",
    ],
    imageKey: "workshopFleetBay",
  },
  {
    id: "modifications-parts",
    title: "Custom Modifications & Ready-Stock Spare Parts",
    summary:
      "In-house lathe machining and ready-stock replacement parts to solve urgent breakdowns or adapt equipment to specific site conditions.",
    bullets: [
      "Ready-Stock Spare Parts: Flexible rubber couplers, drive plates, belts, bearings, oil seals, dust skirts, switches, plugs, and heavy-duty power cables ready for pickup or courier dispatch.",
      "Custom Machinery Modifications: Lathe shaft machining, custom dust-port adaptations, voltage/plug conversions, handle adjustments, and custom tooling plates.",
    ],
    imageKey: "workshopSpareCouplers",
  },
  {
    id: "dispatch-options",
    title: "Workshop Drop-Off & On-Site Technician Dispatch",
    summary:
      "Flexible service routing matched to your machine weight, failure type, and project deadline.",
    bullets: [
      "In-House Workshop Servicing: Drop your equipment off at our Puchong HQ or branch facility for structured diagnostics, transparent repair quotation, and bench testing.",
      "On-Site Technician Dispatch: For heavy three-phase grinders or urgent active-site breakdowns across Selangor and outstation states, our technicians travel to your site for diagnostics and repair.",
    ],
    imageKey: "workshopCustomLathe",
  },
];

export const sparePartsChecklist = [
  "Flexible Rubber Couplers & Planetary Drive Plates",
  "Drive Belts, Timing Belts & Pulleys",
  "Heavy-Duty Bearings & Gearbox Oil Seals",
  "Dust Shrouds, Brush Skirts & Vacuum Hoses",
  "VFD Inverters, Switches, Emergency Stops & Power Cables",
  "Scarifier Drum Shafts, Spacers & Tungsten Cutters",
];
