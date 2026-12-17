import type { MediaKey } from "./media";

export interface FaqItem {
  question: string;
  answer: string;
}

export const homeFaqs: FaqItem[] = [
  {
    question: "Where are Litec Machinery branches located in Malaysia?",
    answer:
      "Litec Machinery Sdn. Bhd. operates three branches: Selangor HQ in Bandar Bukit Puchong (47100 Puchong), our Northern branch in Taman Industri Teguh, Bukit Mertajam (14000 Pulau Pinang), and our Southern branch in Taman Perindustrian Murni, Senai (81400 Johor).",
  },
  {
    question: "Can we rent concrete grinders, scarifiers, or power trowels instead of buying?",
    answer:
      "Yes. Litec offers Daily, Weekly (Save 20%), and Monthly (Save 40%) rentals across planetary floor grinders, edge grinders, scarifiers, floor scrapers, concrete cutters, power trowels, and HEPA dust collectors.",
  },
  {
    question: "Do you provide delivery and operator training for rentals and machine purchases?",
    answer:
      "Yes. Customers may self-pickup from our branch warehouses at zero delivery cost with a complimentary briefing, or arrange delivery anywhere in Peninsular Malaysia. Every technician-delivered rental includes on-site setup, live demonstration, and operator training.",
  },
  {
    question: "What happens if a rental machine breaks down on site?",
    answer:
      "Our technical team dispatches to inspect and repair the unit on-site. If a rapid field repair is not possible, we arrange a replacement unit from available fleet stock to keep your project moving with minimal downtime.",
  },
  {
    question: "Do you repair concrete grinders and scarifiers not bought from Litec?",
    answer:
      "Yes. Our workshop and mobile service technicians handle diagnostics, gearbox overhauls, VFD/inverter electrical troubleshooting, vacuum servicing, and custom lathe modifications for all floor preparation machinery regardless of where the unit was purchased.",
  },
];

export interface BlogArticle {
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  imageKey: MediaKey;
  sections: Array<{
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }>;
}

export const blogArticles: BlogArticle[] = [
  {
    slug: "floor-grinder-vs-scarifier-epoxy-removal-malaysia",
    title: "Floor Grinder vs. Scarifier for Epoxy Removal",
    category: "Surface Prep Guide",
    publishedAt: "2026-11-15",
    readTime: "4 min read",
    excerpt:
      "Thin paint vs. 5mm urethane screed: match machine weight, cutter type, and Concrete Surface Profile (CSP) before mobilizing to site.",
    imageKey: "floorScarifier",
    sections: [
      {
        heading: "When to Choose a Planetary Floor Grinder",
        paragraphs: [
          "For thin epoxy coatings, primer coats, carpet glue, or polishing projects, a planetary grinder such as the CFS-N63, CFS-N70, or LINAX K-30 removes coatings cleanly while preserving slab flatness (CSP 1–2).",
          "Pairing PCD diamond scrapers with medium-bond metal diamond segments lets operators strip failed coatings without gouging the underlying concrete.",
        ],
        bullets: [
          "Best for epoxy topcoats (< 2mm), PU thin films, and exposed aggregate polishing.",
          "Leaves a smoother finish ready for thin-film epoxy or concrete densifiers.",
          "Available in single-phase 240V (K-30ENI / TM-520) and 3-phase 415V (CFS-N70 / KYQ-688).",
        ],
      },
      {
        heading: "When a Drum Scarifier (Milling Machine) Saves Days",
        paragraphs: [
          "Thick polyurethane screeds, pebblewash, asphalt road markings, or severe height reductions (3–15mm) overwhelm standard diamond grinders. A floor scarifier fitted with tungsten carbide (TCT) flail cutters chips away thick layers rapidly and leaves a mechanical key (CSP 3–5).",
        ],
        bullets: [
          "Light-duty 200mm (ZFS-200P / ZFS-200EV): 50–70 m²/hr, 1–3mm depth per pass.",
          "Medium-duty 225–250mm (LINAX F-22P/E, ZFS-250): 100–200 m²/hr for screeds and heavy coatings.",
          "Heavy-duty hydraulic 300mm (ZFS-300EH): 150–250 m²/hr up to 15mm milling depth.",
        ],
      },
    ],
  },
  {
    slug: "single-phase-vs-three-phase-site-power-malaysia",
    title: "Single-Phase vs. Three-Phase Floor Grinders in Malaysia",
    category: "Site Planning",
    publishedAt: "2026-10-28",
    readTime: "3 min read",
    excerpt:
      "Always verify DB box amperage and incoming voltage before booking a grinder rental for shop lots, residential basements, or factories.",
    imageKey: "projCfsN70",
    sections: [
      {
        heading: "Checking Incoming Site Power Before Dispatch",
        paragraphs: [
          "The most common cause of job-site delay is booking a 15kW three-phase planetary grinder for a shop lot or residential property that only has single-phase 240V power.",
          "Before confirming delivery or pickup from our Puchong, Penang, or Johor warehouses, send a quick photo of the site Distribution Board (DB box) to our sales team on WhatsApp.",
        ],
        bullets: [
          "Single-phase 240V (1PH): Suits LINAX K-30ENI, TM-520 3-head grinder, GD-250 edge grinder, KARVA KVG-17E, ZFS-200EV, and XTS-VSHD scraper.",
          "Three-phase 415V (3PH): Suits CFS-N70 (15kW), CFS-N85, KYQ-688, PG-600, LINAX F-22E, and ZFS-300EH hydraulic scarifiers.",
          "No stable electricity on site? Choose petrol or diesel units such as LINAX F-22P, ZFS-200P, K-30N, or FM 500 / FM 600 concrete cutters.",
        ],
      },
    ],
  },
  {
    slug: "preventive-checks-for-concrete-grinder-couplers-dust",
    title: "5 Preventive Workshop Checks for Concrete Grinders",
    category: "Maintenance",
    publishedAt: "2026-09-19",
    readTime: "4 min read",
    excerpt:
      "From flexible rubber couplers and dust skirts to VFD cooling fans—routine checks keep concrete grinders running cleanly under dust load.",
    imageKey: "workshopSpareCouplers",
    sections: [
      {
        heading: "Why Concrete Dust Kills Neglectful Machines",
        paragraphs: [
          "Fine silica concrete dust is abrasive and conductive. Without clean vacuum seals and intact cooling airflow, bearings seize, drive couplers shear, and inverter drives overheat.",
        ],
        bullets: [
          "Inspect yellow flexible rubber couplers and planetary drive plates every 50 operating hours.",
          "Keep brush dust skirts tight against the floor and run an appropriately sized HEPA dust collector.",
          "Blow out VFD inverter cooling fins and check industrial plugs before every 3-phase startup.",
          "Schedule a workshop check at our Puchong HQ whenever abnormal gearbox vibration or uneven disc wear appears.",
        ],
      },
    ],
  },
];
