import type { MediaKey } from "./media";

export interface ProjectShowcaseItem {
  id: string;
  youtubeId: string;
  youtubeUrl: string;
  model: string;
  application: string;
  title: string;
  summary: string;
  specs: string[];
  imageKey: MediaKey;
}

export const projectShowcaseItems: ProjectShowcaseItem[] = [
  {
    id: "cfs-n63-epoxy",
    youtubeId: "gyzv6RGWskE",
    youtubeUrl: "https://youtube.com/shorts/gyzv6RGWskE?feature=share",
    model: "CFS N-63",
    application: "Epoxy Paint Removal",
    title: "CFS N-63 for Epoxy Paint Removal",
    summary:
      "Variable-speed concrete floor grinder stripping aged industrial epoxy coating and leveling uneven floor patches prior to recoating.",
    specs: ["Variable Speed Control", "Built-in LED Work Light", "Dust Collector Connectable"],
    imageKey: "projCfsN63",
  },
  {
    id: "karva-kvg17e-epoxy",
    youtubeId: "BSRO1BXeeNY",
    youtubeUrl: "https://youtube.com/shorts/BSRO1BXeeNY?feature=share",
    model: "Karva KVG-17E",
    application: "Epoxy Paint Removal",
    title: "Karva KVG-17E for Epoxy Paint Removal",
    summary:
      "17-inch low-speed (175 RPM) rotary machine stripping bonded epoxy coating smoothly in tight interior work zones.",
    specs: ["17-Inch Chassis Diameter", "175 RPM Low-Speed Torque", "Single-Phase 220–240V"],
    imageKey: "projKarvaEpoxy",
  },
  {
    id: "karva-kvg17e-metal",
    youtubeId: "aPGb4rg59lQ",
    youtubeUrl: "https://youtube.com/shorts/aPGb4rg59lQ?feature=share",
    model: "Karva KVG-17E",
    application: "Metal Surface Prep",
    title: "Karva KVG-17E for Metal Surface Prep",
    summary:
      "Low-speed controlled surface refinement removing surface oxidation and preparing metal plates cleanly using sanding and polishing pads.",
    specs: ["2.5HP Motor Output", "175 RPM Controlled Handling", "Pads & Brushes Compatible"],
    imageKey: "projKarvaMetal",
  },
  {
    id: "kyq-688-grinding",
    youtubeId: "nyIR1eDb0L0",
    youtubeUrl: "https://youtube.com/shorts/nyIR1eDb0L0?feature=share",
    model: "KYQ-688",
    application: "Concrete Grinding",
    title: "KYQ-688 for Heavy-Duty Concrete Grinding",
    summary:
      "High-output 4-head three-phase planetary grinder leveling commercial warehouse slabs and removing surface contaminants.",
    specs: ["4-Head 3-Phase Grinder", "12-Piece Diamond Setup", "Commercial & Industrial Slabs"],
    imageKey: "projKyq688",
  },
  {
    id: "gd250-coating",
    youtubeId: "BtpaMerAQXc",
    youtubeUrl: "https://youtube.com/shorts/BtpaMerAQXc?feature=share",
    model: "GD250",
    application: "Coating & Edge Removal",
    title: "GD250 for Perimeter & Coating Removal",
    summary:
      "10-inch (250mm) concrete edge grinder working 0mm flush against walls and borders to strip old blue floor coatings.",
    specs: ["250mm (10-Inch) Working Width", "0mm Flush Wall Edge", "~67kg Foldable Frame"],
    imageKey: "projGd250",
  },
  {
    id: "xts-vshd-scraper",
    youtubeId: "lHD6hOio2_4",
    youtubeUrl: "https://youtube.com/shorts/lHD6hOio2_4?feature=share",
    model: "XTS-VSHD",
    application: "Thick Coating Removal",
    title: "XTS-VSHD Floor Scraper for Thick Coating Removal",
    summary:
      "Heavy-duty scraper lifting thick resilient sports and industrial floor coatings cleanly with adjustable blade pitch (25°–44°).",
    specs: ["25°–44° Adjustable Blade", "Integrated Footplate Pressure", "Thick Membrane & PU"],
    imageKey: "projXtsVshd",
  },
  {
    id: "f22-pebblewash",
    youtubeId: "B45BLJs-Gxk",
    youtubeUrl: "https://youtube.com/shorts/B45BLJs-Gxk?feature=share",
    model: "LINAX F-22",
    application: "Pebblewash Milling",
    title: "F-22 Scarifier for Pebblewash Milling",
    summary:
      "Drum scarifier milling dense exterior pebblewash and cement screed rapidly to achieve a uniform CSP 3–4 concrete profile.",
    specs: ["225mm Milling Width", "2–5mm Milling Depth", "100–200 m²/hr Capacity"],
    imageKey: "projF22",
  },
  {
    id: "mkx-jhs-tiles",
    youtubeId: "ClRjZ22seZ8",
    youtubeUrl: "https://youtube.com/shorts/ClRjZ22seZ8?feature=share",
    model: "MKX-JHS",
    application: "Tiles & Mortar Removal",
    title: "MKX-JHS Jackhammer Scraper for Tiles Removal",
    summary:
      "Stand-up ergonomic jackhammer trolley lifting ceramic floor tiles, stubborn adhesive, and mortar beds with minimal operator fatigue.",
    specs: ["44kg Stand-Up Trolley", "Single-Phase 220–240V", "Wide Chisel & Tile Head"],
    imageKey: "projMkxJhs",
  },
  {
    id: "cfs-n70-grinding",
    youtubeId: "662mSHZnZhc",
    youtubeUrl: "https://youtube.com/shorts/662mSHZnZhc?feature=share",
    model: "CFS N-70",
    application: "Concrete Grinding & Polishing",
    title: "CFS N-70 for Concrete Grinding",
    summary:
      "15kW (20HP inverter) 4-head floor grinder delivering 690mm wide grinding passes at 300–1,800 RPM across basement and factory slabs.",
    specs: ["690mm Grinding Width", "15kW / 20HP Inverter", "300–1,800 RPM Variable"],
    imageKey: "projCfsN70",
  },
];
