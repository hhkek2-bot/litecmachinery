import type { Metadata } from "next";
import { IS_PREVIEW_NOINDEX, SITE_URL, siteConfig } from "@/data/site";

export interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
  absoluteTitle?: boolean;
  imagePath?: string;
  locale?: "en_MY" | "ms_MY" | "zh_MY";
  hreflangHome?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  noIndex = false,
  absoluteTitle = false,
  imagePath = "/images/litec/hero-floor-grinder.webp",
  locale = "en_MY",
  hreflangHome = false,
}: PageMetaInput): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;
  const shouldNoIndex = IS_PREVIEW_NOINDEX || noIndex;
  const ogImageUrl = imagePath.startsWith("http")
    ? imagePath
    : `${SITE_URL}${imagePath.startsWith("/") ? imagePath : `/${imagePath}`}`;

  const languages = hreflangHome
    ? {
        "en-MY": `${SITE_URL}/`,
        "ms-MY": `${SITE_URL}/ms/`,
        "zh-Hans-MY": `${SITE_URL}/zh/`,
        "x-default": `${SITE_URL}/`,
      }
    : undefined;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: canonicalUrl,
      ...(languages ? { languages } : {}),
    },
    robots: shouldNoIndex
      ? {
          index: false,
          follow: false,
          googleBot: { index: false, follow: false },
        }
      : {
          index: true,
          follow: true,
        },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: siteConfig.shortName,
      locale,
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 1600,
          height: 1000,
          alt: `${siteConfig.shortName} — Concrete Floor Grinding & Surface Preparation Machinery Malaysia`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}

export function buildOrganizationJsonLd() {
  const selangor = siteConfig.branches[0];
  const penang = siteConfig.branches[1];
  const johor = siteConfig.branches[2];

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: siteConfig.legalName,
    alternateName: siteConfig.shortName,
    url: SITE_URL,
    logo: `${SITE_URL}${siteConfig.logoFullPath}`,
    image: `${SITE_URL}/images/litec/hero-floor-grinder.webp`,
    description: siteConfig.aboutSummary,
    foundingDate: "2018-10-01",
    telephone: siteConfig.office.landlineDisplay,
    email: siteConfig.office.hqEmail,
    sameAs: siteConfig.social.map((s) => s.href),
    address: {
      "@type": "PostalAddress",
      streetAddress: "No. 17 & 19, Jalan BP 5/8, Bandar Bukit Puchong",
      addressLocality: "Puchong",
      addressRegion: "Selangor",
      postalCode: "47100",
      addressCountry: "MY",
    },
    department: [
      {
        "@type": "LocalBusiness",
        name: `${siteConfig.legalName} — ${selangor.label}`,
        telephone: siteConfig.office.landlineDisplay,
        email: siteConfig.office.hqEmail,
        address: {
          "@type": "PostalAddress",
          streetAddress: "No. 17 & 19, Jalan BP 5/8, Bandar Bukit Puchong",
          addressLocality: "Puchong",
          addressRegion: "Selangor",
          postalCode: "47100",
          addressCountry: "MY",
        },
      },
      {
        "@type": "LocalBusiness",
        name: `${siteConfig.legalName} — ${penang.label}`,
        telephone: "+60 11-6566 1566",
        email: siteConfig.office.penangEmail,
        address: {
          "@type": "PostalAddress",
          streetAddress: "16, Lorong Teguh 3, Taman Industri Teguh",
          addressLocality: "Bukit Mertajam",
          addressRegion: "Pulau Pinang",
          postalCode: "14000",
          addressCountry: "MY",
        },
      },
      {
        "@type": "LocalBusiness",
        name: `${siteConfig.legalName} — ${johor.label}`,
        telephone: siteConfig.primaryContact.phoneDisplay,
        address: {
          "@type": "PostalAddress",
          streetAddress: "No. 220, Jalan Murni 10, Taman Perindustrian Murni",
          addressLocality: "Senai",
          addressRegion: "Johor",
          postalCode: "81400",
          addressCountry: "MY",
        },
      },
    ],
    areaServed: [
      { "@type": "State", name: "Selangor" },
      { "@type": "City", name: "Kuala Lumpur" },
      { "@type": "State", name: "Pulau Pinang" },
      { "@type": "State", name: "Johor" },
      { "@type": "Country", name: "Malaysia" },
    ],
    knowsAbout: [
      "Concrete Floor Grinding Machines",
      "Floor Surface Preparation Equipment",
      "Floor Scarifiers and Milling Machines",
      "Floor Scrapers and Strippers",
      "Concrete Power Trowels and Laser Screeds",
      "Industrial HEPA Dust Collectors",
      "Diamond Grinding Cutters and Polishing Pads",
      "Concrete Densifiers and Stone Care Chemicals",
      "Concrete Grinder Repair and Maintenance",
    ],
  };
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path.startsWith("/") ? item.path : `/${item.path}`}`,
    })),
  };
}

export function buildFaqJsonLd(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
