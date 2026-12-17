import React from "react";
import Image from "next/image";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";
import { mediaAssets } from "@/data/media";
import { repairPillars, sparePartsChecklist } from "@/data/repair";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BranchCtaStrip } from "@/components/BranchCtaStrip";

export const metadata = buildPageMetadata({
  title: "Floor Machinery Repair, Maintenance & Parts",
  description:
    "Workshop & on-site repairs for floor grinders, scarifiers, power trowels & vacuums in Malaysia. Gearbox rebuilds, VFD repair, lathe work & parts.",
  path: "/repair-maintenance/",
  imagePath: "/images/litec/workshop-repair-techs.webp",
});

export default function RepairMaintenancePage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Repair & Maintenance", path: "/repair-maintenance/" },
  ]);

  const serviceWaHref = buildWhatsAppUrl(
    siteConfig.primaryContact.whatsappNumber,
    "Hi Litec, I need machinery repair / servicing / replacement spare parts."
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-[#E2E6EC] bg-[#F4F6F9] py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Repair & Maintenance" },
            ]}
          />
          <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#111418] sm:text-5xl">
            Machinery Repair, Maintenance &amp; Spare Parts
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#374151]">
            Downtime costs money on every job site. Litec&apos;s dedicated technicians handle mechanical diagnostics, electrical/VFD repairs, preventive overhauls, custom lathe modifications, and ready-stock spare parts for all floor preparation equipment—whether purchased from us or elsewhere.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <a
              href={serviceWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center rounded bg-[#E0B422] px-6 py-3 text-sm font-bold text-[#111418] hover:bg-[#C89D18]"
            >
              WhatsApp Photo / Video of Fault →
            </a>
            <a
              href={siteConfig.office.landlineHref}
              className="inline-flex min-h-[44px] items-center justify-center rounded border border-[#0B2545] bg-white px-5 py-3 text-sm font-bold text-[#0B2545] hover:bg-[#0B2545] hover:text-white"
            >
              Call Office {siteConfig.office.landlineDisplay}
            </a>
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-[1280px] space-y-14 px-4 sm:px-6">
          {repairPillars.map((pillar, idx) => {
            const media = mediaAssets[pillar.imageKey];
            const isEven = idx % 2 === 1;
            return (
              <div
                key={pillar.id}
                className="grid items-center gap-10 border-b border-[#E2E6EC] pb-12 last:border-b-0 last:pb-0 lg:grid-cols-12"
              >
                <div className={`space-y-4 lg:col-span-6 ${isEven ? "lg:order-2" : ""}`}>
                  <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-[#111418]">
                    {pillar.title}
                  </h2>
                  <p className="text-base leading-relaxed text-[#374151]">
                    {pillar.summary}
                  </p>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-[#374151]">
                    {pillar.bullets.map((b) => (
                      <li key={b}>• {b}</li>
                    ))}
                  </ul>
                </div>
                <div className={`lg:col-span-6 ${isEven ? "lg:order-1" : ""}`}>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-[#D5DDE7] bg-[#F4F6F9]">
                    <Image
                      src={media.src}
                      alt={media.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 600px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-t border-[#E2E6EC] bg-[#F4F6F9] py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-[#111418]">
            Common Ready-Stock Replacement Spare Parts
          </h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {sparePartsChecklist.map((part) => (
              <div
                key={part}
                className="rounded border border-[#D5DDE7] bg-white px-4 py-3 text-sm font-medium text-[#111418]"
              >
                {part}
              </div>
            ))}
          </div>
        </div>
      </section>

      <BranchCtaStrip
        title="Book Workshop Servicing or Order Spare Parts"
        subtitle="Send a clear photo of the machine model plate, fault symptom, or damaged coupler/switch—our service team will advise quickly."
        prefillMessage="Hi Litec, I would like to book workshop / on-site machine repair or order spare parts."
      />
    </>
  );
}
