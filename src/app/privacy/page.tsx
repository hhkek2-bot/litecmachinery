import React from "react";
import { siteConfig } from "@/data/site";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy notice for Litec Machinery Sdn. Bhd. explaining how enquiries shared by WhatsApp, phone, and email are handled.",
  path: "/privacy/",
});

export default function PrivacyPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy/" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <section className="bg-white py-14">
        <div className="mx-auto max-w-3xl space-y-6 px-4 sm:px-6">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
          <h1 className="font-display text-3xl font-extrabold uppercase text-[#111418] sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="text-sm text-[#525D6B]">
            Last updated: December 2026 · {siteConfig.legalName}
          </p>
          <p className="text-base leading-relaxed text-[#374151]">
            {siteConfig.legalName} respects your privacy. This website provides machinery product, rental, and repair information along with direct telephone, WhatsApp, and email links to our Selangor, Penang, and Johor teams.
          </p>
          <h2 className="font-display text-xl font-bold text-[#0B2545]">
            Enquiry Information You Share With Us
          </h2>
          <p className="text-base leading-relaxed text-[#374151]">
            When you contact our sales or workshop personnel via WhatsApp, telephone, or email ({siteConfig.office.hqEmail}), the project details, site photos, or contact details you share are used strictly to prepare quotations, schedule deliveries, or coordinate equipment servicing.
          </p>
          <h2 className="font-display text-xl font-bold text-[#0B2545]">
            Analytics &amp; Technical Logs
          </h2>
          <p className="text-base leading-relaxed text-[#374151]">
            Aggregate site usage metrics (page visits and outbound enquiry button clicks) may be measured using privacy-configured analytics without selling personal data to third parties.
          </p>
          <h2 className="font-display text-xl font-bold text-[#0B2545]">
            Contact for Privacy Questions
          </h2>
          <p className="text-base leading-relaxed text-[#374151]">
            For enquiries regarding your communications with {siteConfig.legalName}, email{" "}
            <a href={siteConfig.office.hqEmailHref} className="font-semibold text-[#0B2545] hover:underline">
              {siteConfig.office.hqEmail}
            </a>{" "}
            or call{" "}
            <a href={siteConfig.office.landlineHref} className="font-semibold text-[#0B2545] hover:underline">
              {siteConfig.office.landlineDisplay}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
