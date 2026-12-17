import type { MediaKey } from "./media";

export interface SalesSubItem {
  id: string;
  name: string;
  description: string;
  models?: string[];
  imageKey: MediaKey;
  whatsappPrompt: string;
}

export interface SalesCategory {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  directAnswer: string;
  summary: string;
  heroImageKey: MediaKey;
  subItems: SalesSubItem[];
}

export const salesCategories: SalesCategory[] = [
  {
    id: "surface-prep",
    slug: "surface-preparation-machinery",
    title: "Floor Surface Preparation Machinery",
    shortTitle: "Surface Prep Machinery",
    directAnswer:
      "Litec supplies light-duty and heavy-duty surface preparation equipment—including planetary floor grinders, edge grinders, scarifiers, scrapers, shot blasters, and concrete cutters—configured for single-phase (220–240V) and three-phase (415V) job sites across Malaysia.",
    summary:
      "Light-duty and heavy-duty machines engineered to strip old coatings, level uneven slabs, and grind or polish concrete surfaces to a high-gloss finish.",
    heroImageKey: "floorGrinder",
    subItems: [
      {
        id: "floor-grinders",
        name: "Floor Grinders",
        description:
          "Single-head, two-head, 3-head, and 4-head planetary and rotary grinders built for fast epoxy/PU removal, slab leveling, and concrete polishing across any floor area.",
        models: [
          "CFS-N63 / CFS-N70 (4-Head Planetary)",
          "CFS-N85 / CFS-C86 (Remote Planetary)",
          "KYQ-688 / KY-640 / CRZ-650 (3PH Heavy-Duty)",
          "LINAX K-30ENI / K-30ENIII / K-60E / PG-600",
        ],
        imageKey: "floorGrinder",
        whatsappPrompt: "Hi Litec, I would like pricing and stock availability for Concrete Floor Grinders.",
      },
      {
        id: "handheld-grinders",
        name: "Handheld Grinders",
        description:
          "Compact, lightweight grinders designed for tight corners, staircases, kerbs, walls, and precision detailing where walk-behind units cannot reach.",
        models: ["LINAX HK-10M Handheld Grinder", "LINAX HF-50E Handheld Scarifier", "LINAX HC-10M Cutter"],
        imageKey: "actionHandheld",
        whatsappPrompt: "Hi Litec, I would like to enquire about Handheld Concrete Grinders.",
      },
      {
        id: "edge-grinders",
        name: "Edge Grinders",
        description:
          "Specialized perimeter grinders engineered to grind 0mm flush against walls, columns, and borders without manual handheld touch-ups.",
        models: ["GD-250 / GD-250C / GD-250S (250mm 10-Inch)", "ZFG-250SC", "LINAX K-200ENV"],
        imageKey: "edgeGrinder",
        whatsappPrompt: "Hi Litec, I would like to enquire about Edge Grinders (GD-250 series / Linax).",
      },
      {
        id: "floor-polishers",
        name: "Floor Polishers",
        description:
          "Controlled low-speed and high-speed polishers built to strip light coatings, sand subfloors, and refine concrete or natural stone to a clean gloss.",
        models: ["KARVA KVG-17E (17\" 2.5HP Low-Speed 175RPM)", "Rotary Multi-Use Polishers"],
        imageKey: "floorPolisher",
        whatsappPrompt: "Hi Litec, I would like to enquire about Floor Polishers (Karva KVG-17E).",
      },
      {
        id: "floor-scarifiers",
        name: "Floor Scarifiers",
        description:
          "Aggressive drum milling machines for heavy concrete profiling (CSP 3–5), road-marking removal, pebblewash milling, and thick epoxy or screed stripping.",
        models: [
          "ZFS-200P / ZFS-200E / ZFS-200EV (200mm)",
          "ZFS-250D / ZFS-250E / ZFS-250EV (250mm)",
          "LINAX F-22P / F-22E · ZFS-300EH Hydraulic",
        ],
        imageKey: "floorScarifier",
        whatsappPrompt: "Hi Litec, I would like pricing and model options for Concrete Floor Scarifiers.",
      },
      {
        id: "floor-scrapers",
        name: "Floor Scrapers & Strippers",
        description:
          "High-torque electric, dual-power, and jackhammer-assisted stripping machines built to lift bonded carpets, vinyl tiles, adhesives, membrane, and thick PU.",
        models: ["XTS-VSHD Dual-Power Stripper", "MKX-JHS Jackhammer Scraper (Makinex)", "LINAX VS-3E II"],
        imageKey: "floorScraper",
        whatsappPrompt: "Hi Litec, I would like to enquire about Floor Scrapers / Strippers.",
      },
      {
        id: "shot-blasters",
        name: "Shot Blasters",
        description:
          "Dust-free steel-shot profiling systems that clean, blast, and texture concrete slabs in a single pass for high-bond industrial epoxy and polyurethane adhesion.",
        models: ["Walk-Behind Closed-Circuit Shot Blasting Units (Enquire for Model Specs)"],
        imageKey: "workshopFleetBay",
        whatsappPrompt: "Hi Litec, I would like specifications and availability for Concrete Shot Blasters.",
      },
      {
        id: "concrete-cutters",
        name: "Concrete Cutters",
        description:
          "Walk-behind floor saws engineered for straight expansion joint cutting, slab trenching, and controlled concrete or asphalt slab demolition.",
        models: ["FM 500 Diesel Concrete Cutter", "FM 600 Heavy-Duty Concrete Cutter"],
        imageKey: "concreteCutter",
        whatsappPrompt: "Hi Litec, I would like to enquire about Walk-Behind Concrete Cutters (FM 500 / FM 600).",
      },
    ],
  },
  {
    id: "concrete-finishing",
    slug: "concrete-finishing-leveling",
    title: "Concrete Finishing & Leveling Machinery",
    shortTitle: "Concrete Finishing",
    directAnswer:
      "Litec supplies walk-behind power trowels, twin-rotor ride-on power trowels, electric laser screed machines, and concrete vibrating pokers to level, compact, and trowel freshly poured slabs across warehouse and commercial pours.",
    summary:
      "Precision equipment designed to level, compact, and smooth freshly poured concrete slabs with speed and flatness accuracy.",
    heroImageKey: "laserScreed",
    subItems: [
      {
        id: "walk-behind-trowels",
        name: "Walk-Behind Power Trowels",
        description:
          "Maneuverable engine-driven trowels ideal for floating and finishing slab edges, columns, and small-to-medium concrete pours.",
        models: ["CTE-436 Walk-Behind Power Trowel (Honda Engine)"],
        imageKey: "walkBehindTrowel",
        whatsappPrompt: "Hi Litec, I would like to enquire about Walk-Behind Power Trowels (CTE-436).",
      },
      {
        id: "ride-on-trowels",
        name: "Ride-On Power Trowels",
        description:
          "High-output twin-rotor ride-on trowels engineered for uniform, high-productivity finishing across large factory and warehouse slabs.",
        models: ["CTE-836 Ride-On Power Trowel"],
        imageKey: "powerTrowel",
        whatsappPrompt: "Hi Litec, I would like to enquire about Ride-On Power Trowels (CTE-836).",
      },
      {
        id: "laser-screeds",
        name: "Laser Screed Machines & Vibrators",
        description:
          "Automated electric laser-guided screeding systems for tight floor flatness tolerances, paired with 50mm concrete vibrating rods (8m / 12m) for void-free compaction.",
        models: ["VANSE DZ25-2 Walk-Behind Laser Screed", "LITEC 50mm Concrete Vibrating Rod (8m / 12m)"],
        imageKey: "laserScreed",
        whatsappPrompt: "Hi Litec, I would like details on the Vanse DZ25-2 Laser Screed and Concrete Vibrating Rods.",
      },
    ],
  },
  {
    id: "dust-collectors",
    slug: "industrial-dust-collectors",
    title: "Industrial Dust Collectors & Vacuums",
    shortTitle: "Dust Collectors",
    directAnswer:
      "Litec supplies single-motor, dual-motor, and four-motor HEPA and cyclonic industrial dust extractors matched to grinders, scarifiers, edge grinders, and woodworking setups.",
    summary:
      "High-efficiency HEPA and cyclonic dust extraction systems built to pair seamlessly with grinders, scarifiers, and shot blasters—keeping job sites clean, compliant, and safe.",
    heroImageKey: "dustCollector",
    subItems: [
      {
        id: "hepa-dust-collectors",
        name: "HEPA & Multi-Motor Dust Extractors",
        description:
          "Heavy-duty vacuum units with S-wand, floor nozzle, hose, and replacement dust bags for dry grinding, scarifying, and indoor factory dust control.",
        models: [
          "LTC-D41 (4-Motor Heavy-Duty Dust Collector)",
          "DASHCLEAN H-26 (2-Motor) & G-32 HEPA Extractor",
          "LINAX L-1 Compact · V-2 Dual Head · LV-4",
        ],
        imageKey: "dustCollector",
        whatsappPrompt: "Hi Litec, I need recommendations on Industrial Dust Collectors for our grinder/scarifier.",
      },
      {
        id: "compact-vacuums",
        name: "Portable & Workshop Dust Vacuums",
        description:
          "Compact concrete and workshop dust vacuums easy to load into site vans for edge grinding, light scarifying, and sawdust extraction.",
        models: ["DASHCLEAN H-26", "LINAX L-1", "Industrial Wood Dust Collector"],
        imageKey: "dustCollectorH26",
        whatsappPrompt: "Hi Litec, I would like pricing for compact/2-motor Dust Collectors (H-26 / L-1).",
      },
    ],
  },
  {
    id: "diamond-tooling",
    slug: "diamond-tooling-accessories",
    title: "Diamond Tooling & Floor Accessories",
    shortTitle: "Diamond Tooling & Tools",
    directAnswer:
      "Ready-stock metal-bond diamond grinding segments, PCD coating-removal tools, resin polishing pads, 2-sided sanding discs, saw blades, and hand application tools (trowels, gauge rakes, spike rollers) matched to your machine plate and floor hardness.",
    summary:
      "Durable consumables and application tools engineered for maximum cutting life and smooth surface finishes across concrete, epoxy, and stone.",
    heroImageKey: "applicationTools",
    subItems: [
      {
        id: "diamond-cutters",
        name: "Diamond Grinding Cutters & PCD Tools",
        description:
          "Metal-bond diamond segments in soft, medium, and hard bonds plus PCD scrapers matched to your concrete Mohs hardness and machine head count.",
        models: ["Trapezoid & Quick-Lock Segments", "PCD Coating Removal Shoes", "Scarifier TCT Cutters"],
        imageKey: "projKarvaMetal",
        whatsappPrompt: "Hi Litec, I need Diamond Grinding Cutters / PCD / TCT cutters for my machine.",
      },
      {
        id: "polishing-sanding-pads",
        name: "Polishing, Sanding & Scrubbing Pads",
        description:
          "Progressive-grit resin diamond polishing pads, 403mm (16-inch) 2-sided sanding pads (#16/#24/#60/#80/#120), and heavy-duty non-woven floor maintenance pads.",
        models: [
          "Resin Diamond Polishing Pads (Concrete / Terrazzo / Stone)",
          "16\" 2-Sided Sanding Pads (#16–#120)",
          "Non-Woven Cleaning & Buffing Pads",
        ],
        imageKey: "sandingPrep",
        whatsappPrompt: "Hi Litec, I would like pricing for Polishing Pads / Sanding Pads / Scrubbing Pads.",
      },
      {
        id: "diamond-blades",
        name: "Concrete Diamond Saw Blades",
        description:
          "High-strength diamond saw blades sized for FM 500 / FM 600 concrete cutters, handheld saws, expansion joints, and slab trenching.",
        models: ["Wet & Dry Concrete / Asphalt Diamond Blades"],
        imageKey: "concreteCutter",
        whatsappPrompt: "Hi Litec, I need Concrete Diamond Blades—can you share available blade sizes?",
      },
      {
        id: "application-tools",
        name: "Application & Hand Tools",
        description:
          "Notched trowels (U-tooth, V-tooth, square, round, pointed), stainless-steel spike rollers (9\" & 18\" / 18mm needles), 9\" epoxy rollers (4mm/8mm/11mm), and gauge rakes.",
        models: [
          "Hand-Crafted Epoxy & Mortar Trowels (280–406mm)",
          "Stainless-Steel Needle Spike Rollers (9\" / 18\")",
          "No-Shedding 9\" Coating Rollers & Gauge Rakes",
        ],
        imageKey: "applicationTools",
        whatsappPrompt: "Hi Litec, I would like to order Spike Rollers, Epoxy Rollers, Gauge Rakes, or Hand Trowels.",
      },
    ],
  },
  {
    id: "concrete-chemicals",
    slug: "concrete-chemicals-hardeners",
    title: "Concrete Chemicals & Hardeners",
    shortTitle: "Concrete Chemicals",
    directAnswer:
      "Litec supplies penetrating silicate concrete densifiers, liquid hardeners, high-bond repair mortars, acid stains, and gloss sealers engineered to strengthen dusty or porous concrete slabs and lock in long-lasting polished finishes.",
    summary:
      "High-performance treatments that strengthen weak slabs, repair surface defects, and lock in long-lasting gloss and stain resistance.",
    heroImageKey: "concreteChemicals",
    subItems: [
      {
        id: "densifiers-hardeners",
        name: "Concrete Densifiers & Liquid Hardeners",
        description:
          "Penetrating lithium and silicate formulations that react with free lime inside concrete to increase surface hardness, abrasion resistance, and dust-proofing.",
        imageKey: "concreteChemicals",
        whatsappPrompt: "Hi Litec, I would like recommendations on Concrete Densifiers & Liquid Hardeners.",
      },
      {
        id: "repair-mortars",
        name: "Repair Mortars & Welding Agents",
        description:
          "High-bond patching compounds and fast-setting crack-repair agents (including Bonddex cementitious repair systems) for restoring spalled joints and pinholes.",
        imageKey: "stoneCare",
        whatsappPrompt: "Hi Litec, I need Concrete Repair Mortars / Crack Fillers—can you advise on suitable products?",
      },
      {
        id: "diamond-glaze",
        name: "Diamond Glaze, Stains & Brighteners",
        description:
          "Protective concrete sealers, nano dyes, acid stains, and gloss enhancers that deepen color tone and boost oil/water stain resistance on polished floors.",
        imageKey: "concreteChemicals",
        whatsappPrompt: "Hi Litec, I would like to enquire about Concrete Diamond Glaze, Brighteners, or Stains.",
      },
    ],
  },
  {
    id: "stone-care",
    slug: "stone-care-restoration",
    title: "Stone Care & Restoration Chemicals",
    shortTitle: "Stone Care Chemicals",
    directAnswer:
      "Specialized stone care chemicals for marble, granite, terrazzo, and natural stone—covering pH-balanced stain removers, resin/epoxy strippers, grinding powders, crystallizers, penetrating sealers, and chip/crack fillers.",
    summary:
      "Specialized restoration and maintenance solutions formulated for marble, granite, terrazzo, and natural stone surfaces.",
    heroImageKey: "stoneCare",
    subItems: [
      {
        id: "stone-cleaners-strippers",
        name: "Deep Cleaners, Stain Removers & Coating Strippers",
        description:
          "pH-balanced cleaners and targeted poultices that lift oil, rust, and organic stains without etching stone, alongside heavy-duty epoxy and sealer strippers.",
        imageKey: "stoneCare",
        whatsappPrompt: "Hi Litec, I need Deep Cleaners, Stain Removers, or Coating Strippers for stone/terrazzo.",
      },
      {
        id: "stone-crystallizers",
        name: "Grinding Powders, Crystallizers & Glazes",
        description:
          "Fine abrasive decontamination powders and surface-hardening crystallizers that restore worn traffic lanes to a durable, high-clarity wet-look shine.",
        imageKey: "floorPolisher",
        whatsappPrompt: "Hi Litec, I would like to enquire about Stone Crystallizers, Grinding Powders & Glazes.",
      },
      {
        id: "stone-sealers-fillers",
        name: "Color Enhancers, Sealers & Crack Fillers",
        description:
          "Penetrating water-and-oil-repellent stone sealers, color enhancers, and fast-curing mineral/resin fillers for chips, fissures, and hollow spots.",
        imageKey: "concreteChemicals",
        whatsappPrompt: "Hi Litec, I would like to enquire about Stone Sealers, Color Enhancers, or Hollow/Crack Fillers.",
      },
    ],
  },
];

export interface QuickReferenceRow {
  task: string;
  recommendedMachine: string;
  toolingOrChemical: string;
  powerOption: string;
}

export const salesReferenceTable: QuickReferenceRow[] = [
  {
    task: "Thin Epoxy / PU Coating Removal (< 2mm)",
    recommendedMachine: "Floor Grinder (CFS-N63 / N70 / K-30) or GD-250 Edge Grinder",
    toolingOrChemical: "PCD Segments + Medium-Bond Metal Diamonds (Grit #16/#30)",
    powerOption: "1-Phase (240V) or 3-Phase (415V)",
  },
  {
    task: "Thick Screed, Road Markings or Heavy Grooving (2–15mm)",
    recommendedMachine: "Floor Scarifier (ZFS-200 / ZFS-250 / F-22 / ZFS-300EH)",
    toolingOrChemical: "TCT Tungsten Carbide Flail Cutters (5-pt / 6-pt / 8-pt)",
    powerOption: "Petrol / Diesel / 1PH / 3PH Electric",
  },
  {
    task: "Bonded Vinyl, Carpet Glue, Tiles & Mortar Beds",
    recommendedMachine: "Floor Scraper / Stripper (XTS-VSHD, LINAX VS-3E II, MKX-JHS)",
    toolingOrChemical: "Heavy-Duty Steel Scraper Blades & Wide Chisel Heads",
    powerOption: "Single-Phase 220–240V Electric",
  },
  {
    task: "High-Gloss Concrete Polishing & Hardening",
    recommendedMachine: "4-Head Planetary Grinder (CFS-N70 / N85 / C86 / KYQ-688)",
    toolingOrChemical: "Metal Diamonds -> Resin Pads (#50–#3000) + Densifier + Glaze",
    powerOption: "3-Phase 415V + HEPA Dust Collector",
  },
  {
    task: "Fresh Slab Leveling & Finishing",
    recommendedMachine: "VANSE DZ25-2 Laser Screed + CTE-436 / CTE-836 Power Trowel",
    toolingOrChemical: "50mm Concrete Vibrator (8m/12m) + Float Pans / Finish Blades",
    powerOption: "Electric Drive Screed / Petrol Engine Trowels",
  },
];
