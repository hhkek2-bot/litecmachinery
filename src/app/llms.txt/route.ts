import { NextResponse } from "next/server";
import { SITE_URL, siteConfig } from "@/data/site";
import { salesCategories } from "@/data/sales";
import { projectShowcaseItems } from "@/data/projects";
import { blogArticles } from "@/data/faqs";

export const dynamic = "force-static";

export async function GET() {
  const lines = [
    `# ${siteConfig.legalName}`,
    "",
    `> ${siteConfig.aboutSummary}`,
    "",
    "## Branches & Direct Contacts",
    `- Office Landline: ${siteConfig.office.landlineDisplay} | Hotline: ${siteConfig.office.hotlineDisplay}`,
    `- Emails: ${siteConfig.office.hqEmail} (HQ) | ${siteConfig.office.penangEmail} (Penang)`,
    ...siteConfig.branches.map(
      (b) =>
        `- ${b.label}: ${b.address} | Contacts: ${b.contacts
          .map((c) => `${c.name} (${c.phoneDisplay})`)
          .join(", ")}`
    ),
    "",
    "## Primary Pages",
    `- Homepage: ${SITE_URL}/`,
    `- Sales Catalogue: ${SITE_URL}/sales/`,
    `- Machinery Rental (Daily / Weekly Save 20% / Monthly Save 40%): ${SITE_URL}/rental/`,
    `- Repair, Maintenance & Spare Parts: ${SITE_URL}/repair-maintenance/`,
    `- Project Showcase Videos: ${SITE_URL}/projects/`,
    `- Practical Flooring Guides: ${SITE_URL}/blog/`,
    `- Branches & Contact: ${SITE_URL}/contact/`,
    `- Bahasa Malaysia: ${SITE_URL}/ms/ | Chinese (中文): ${SITE_URL}/zh/`,
    "",
    "## Sales Product Categories",
    ...salesCategories.map(
      (c) => `- ${c.title}: ${SITE_URL}/sales/#${c.slug} — ${c.summary}`
    ),
    "",
    "## Project Showcase Videos",
    ...projectShowcaseItems.map(
      (p) => `- ${p.title} (${p.model}): ${p.youtubeUrl}`
    ),
    "",
    "## Practical Guides",
    ...blogArticles.map((a) => `- ${a.title}: ${SITE_URL}/blog/${a.slug}/`),
  ];

  return new NextResponse(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
