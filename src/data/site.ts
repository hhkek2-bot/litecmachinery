export interface BranchContact {
  name: string;
  role: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappUrl: string;
}

export interface BranchInfo {
  id: "selangor" | "penang" | "johor";
  label: string;
  regionTag: string;
  establishedYear: string;
  address: string;
  cityState: string;
  postcode: string;
  landlineDisplay?: string;
  landlineHref?: string;
  email?: string;
  directionsUrl: string;
  coverageNote: string;
  contacts: BranchContact[];
}

const rawSiteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://litecmachinery.com").trim();
export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");

export const IS_PREVIEW_NOINDEX = process.env.NEXT_PUBLIC_PREVIEW_NOINDEX === "true";

export function buildWhatsAppUrl(phoneDigits: string, prefillMessage: string): string {
  const clean = phoneDigits.replace(/[^0-9]/g, "");
  return `https://wa.me/${clean}?text=${encodeURIComponent(prefillMessage)}`;
}

export const siteConfig = {
  legalName: "Litec Machinery Sdn. Bhd.",
  shortName: "Litec Machinery",
  wordmark: "LITEC",
  tagline: "Concrete Grinding, Surface Preparation & Flooring Machinery Malaysia",
  logoPath: "/images/litec/litec-logo-sm.webp",
  logoFullPath: "/images/litec/litec-logo.png",
  logoWordmarkPath: "/images/litec/litec-wordmark.png",
  aboutSummary:
    "Litec Machinery Sdn. Bhd. supplies floor surface preparation machinery, concrete finishing equipment, diamond tooling, dust collectors, and surface chemicals for sale and rental across Malaysia, backed by technical training, workshop repairs, and nationwide support from Selangor, Penang, and Johor.",
  vision:
    "To be Malaysia's premier one-stop centre for the concrete polishing, surface preparation, and floor coating industries—driving mutual growth and success through continuous education and hands-on training.",
  mission:
    "To ensure customers' success by delivering reliable products, practical job-site expertise, and responsive after-sales support while building lasting partnerships with contractors, suppliers, and industry leaders.",
  coreValues: [
    {
      title: "Tailored Consultation",
      description:
        "Share your slab condition, coating thickness, power supply, and target finish. Our team recommends the right machine class, tooling bond, and chemical setup for your site.",
    },
    {
      title: "Hands-On Technical Expertise",
      description:
        "Dedicated technicians assist with electrical setup, live demonstrations, and operator training so your crew runs safely from day one.",
    },
    {
      title: "Ready Stock & Fast Turnaround",
      description:
        "Well-stocked machinery, diamond tooling, chemicals, and replacement parts across our branches minimize downtime and keep site schedules on track.",
    },
    {
      title: "True Partnership",
      description:
        "We support contractors beyond the handover—combining sales, flexible daily-to-monthly rental, spare parts, and workshop overhauls.",
    },
  ],
  milestones: [
    {
      year: "2018",
      title: "Foundation — Selangor HQ",
      description:
        "Established in Bandar Bukit Puchong as a specialized flooring supplier supporting local contractors with practical job-site advice, machinery, diamond grinding cutters, polishing pads, and surface chemicals.",
    },
    {
      year: "2024",
      title: "Northern Expansion — Penang Branch",
      description:
        "Opened our Bukit Mertajam branch in Pulau Pinang to serve contractors, factories, and floor preparation projects across the northern region.",
    },
    {
      year: "2026",
      title: "Southern Expansion — Johor Branch",
      description:
        "Expanded into Taman Perindustrian Murni, Senai, Johor to strengthen nationwide support and faster machinery stock access across Peninsular Malaysia.",
    },
  ],
  suppliedBrands: [
    {
      name: "LITEC",
      focus: "Scarifiers, Edge Grinders, Dust Collectors & Power Trowels",
    },
    {
      name: "LINAX",
      focus: "Japanese Floor Grinders, Scarifiers, Milling Machines & Strippers",
    },
    {
      name: "CFS",
      focus: "4-Head Planetary Concrete Floor Grinders & Polishers",
    },
    {
      name: "KARVA",
      focus: "Low-Speed Rotary Polishers & Floor Scrubbers",
    },
    {
      name: "MAKINEX",
      focus: "Stand-Up Jackhammer Floor Scrapers & Tile Strippers",
    },
    {
      name: "VANSE",
      focus: "Walk-Behind Electric Laser Screed Leveling Systems",
    },
    {
      name: "DASHCLEAN",
      focus: "Industrial & HEPA Dust Extraction Systems",
    },
    {
      name: "KENYE",
      focus: "Heavy-Duty 4-Head Grinders & Diamond Cutters",
    },
  ],
  office: {
    landlineDisplay: "+603-5885 1502",
    landlineHref: "tel:+60358851502",
    hotlineDisplay: "1700-81-3077",
    hotlineHref: "tel:1700813077",
    hqEmail: "litec@litecmachinery.com",
    hqEmailHref: "mailto:litec@litecmachinery.com",
    penangEmail: "litecpg@litecmachinery.com",
    penangEmailHref: "mailto:litecpg@litecmachinery.com",
  },
  primaryContact: {
    name: "Leong",
    role: "Corporate & Nationwide Enquiries",
    phoneDisplay: "+60 17-372 9061",
    phoneHref: "tel:+60173729061",
    whatsappNumber: "60173729061",
    whatsappBaseUrl: "https://wa.me/60173729061",
  },
  branches: [
    {
      id: "selangor",
      label: "Selangor HQ (Puchong)",
      regionTag: "HQ & Central Workshop",
      establishedYear: "2018",
      address: "No. 17 & 19, Jalan BP 5/8, Bandar Bukit Puchong, 47100 Puchong, Selangor",
      cityState: "Puchong, Selangor",
      postcode: "47100",
      landlineDisplay: "+603-5885 1502",
      landlineHref: "tel:+60358851502",
      email: "litec@litecmachinery.com",
      directionsUrl:
        "https://www.google.com/maps/search/?api=1&query=No.+17+%26+19+Jalan+BP+5%2F8+Bandar+Bukit+Puchong+47100+Puchong+Selangor",
      coverageNote: "Selangor, Kuala Lumpur, Putrajaya, Negeri Sembilan, Melaka, Pahang & Nationwide Dispatch",
      contacts: [
        {
          name: "Leong",
          role: "HQ & Nationwide Enquiries",
          phoneDisplay: "+60 17-372 9061",
          phoneHref: "tel:+60173729061",
          whatsappUrl: "https://wa.me/60173729061",
        },
        {
          name: "Central Region Sales 1",
          role: "Sales & Rental Desk",
          phoneDisplay: "+60 12-855 8457",
          phoneHref: "tel:+60128558457",
          whatsappUrl: "https://wa.me/60128558457",
        },
        {
          name: "Central Region Sales 2",
          role: "Sales & Rental Desk",
          phoneDisplay: "+60 12-915 0265",
          phoneHref: "tel:+60129150265",
          whatsappUrl: "https://wa.me/60129150265",
        },
      ],
    },
    {
      id: "penang",
      label: "Penang Branch (Bukit Mertajam)",
      regionTag: "Northern Region",
      establishedYear: "2024",
      address: "16, Lorong Teguh 3, Taman Industri Teguh, 14000 Bukit Mertajam, Pulau Pinang",
      cityState: "Bukit Mertajam, Pulau Pinang",
      postcode: "14000",
      email: "litecpg@litecmachinery.com",
      directionsUrl:
        "https://www.google.com/maps/search/?api=1&query=16+Lorong+Teguh+3+Taman+Industri+Teguh+14000+Bukit+Mertajam+Pulau+Pinang",
      coverageNote: "Penang, Kedah, Perlis, Perak & Northern Industrial Corridors",
      contacts: [
        {
          name: "Angie",
          role: "Northern Region Sales & Rental",
          phoneDisplay: "+60 11-6566 1566",
          phoneHref: "tel:+601165661566",
          whatsappUrl: "https://wa.me/601165661566",
        },
        {
          name: "Leong",
          role: "Corporate & Technical Routing",
          phoneDisplay: "+60 17-372 9061",
          phoneHref: "tel:+60173729061",
          whatsappUrl: "https://wa.me/60173729061",
        },
      ],
    },
    {
      id: "johor",
      label: "Johor Branch (Senai)",
      regionTag: "Southern Region",
      establishedYear: "2026",
      address: "No. 220, Jalan Murni 10, Taman Perindustrian Murni, 81400 Senai, Johor",
      cityState: "Senai, Johor",
      postcode: "81400",
      directionsUrl:
        "https://www.google.com/maps/search/?api=1&query=No.+220+Jalan+Murni+10+Taman+Perindustrian+Murni+81400+Senai+Johor",
      coverageNote: "Johor Bahru, Senai, Pasir Gudang, Kulai & Southern Region Projects",
      contacts: [
        {
          name: "Leong",
          role: "Southern Expansion & Dispatch Enquiries",
          phoneDisplay: "+60 17-372 9061",
          phoneHref: "tel:+60173729061",
          whatsappUrl: "https://wa.me/60173729061",
        },
      ],
    },
  ] satisfies BranchInfo[],
  social: [
    {
      label: "Facebook HQ",
      href: "https://www.facebook.com/litecmachineryhq",
    },
    {
      label: "YouTube",
      href: "https://www.youtube.com/@litecmachinery",
    },
    {
      label: "TikTok HQ",
      href: "https://www.tiktok.com/@litecmachinery",
    },
    {
      label: "TikTok Penang",
      href: "https://www.tiktok.com/@litecpenang",
    },
  ],
  // Antbuildz AI Webstore & Emma Live Chat slot (remains inactive until provisioned in panel.antbuildz.com)
  webstore: {
    enabled: false,
    storeUrl: "",
    storeLabel: "Online Store",
    aiAgentId: "",
    aiAgentName: "Litec Machinery AI Assistant",
    aiAgentUrl: "",
    aiAgentEmbedUrl: "",
    aiAgentLabel: "Litec Machinery AI Assistant",
  },
  navigation: [
    { label: "Sales", href: "/sales/" },
    { label: "Rental", href: "/rental/" },
    { label: "Repair & Parts", href: "/repair-maintenance/" },
    { label: "Projects", href: "/projects/" },
    { label: "Guides", href: "/blog/" },
    { label: "Contact", href: "/contact/" },
  ],
  footerLinks: {
    services: [
      { label: "Machinery & Tooling Sales", href: "/sales/" },
      { label: "Floor Equipment Rental", href: "/rental/" },
      { label: "Repair & Spare Parts", href: "/repair-maintenance/" },
      { label: "Project Showcase Videos", href: "/projects/" },
    ],
    company: [
      { label: "Practical Flooring Guides", href: "/blog/" },
      { label: "Branches & Contact", href: "/contact/" },
      { label: "Privacy Policy", href: "/privacy/" },
    ],
  },
} as const;
