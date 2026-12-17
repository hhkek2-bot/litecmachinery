import React from "react";
import Image from "next/image";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";
import { mediaAssets } from "@/data/media";
import { salesCategories, salesReferenceTable } from "@/data/sales";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BranchCtaStrip } from "@/components/BranchCtaStrip";

export const metadata = buildPageMetadata({
  title: "Machinery, Diamond Tooling & Chemicals",
  description:
    "Concrete floor grinders, scarifiers, power trowels, laser screeds, dust collectors, diamond tooling & chemicals stocked in Selangor, Penang & Johor.",
  path: "/sales/",
  imagePath: "/images/litec/cat-floor-grinder.webp",
});

export default function SalesPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Sales", path: "/sales/" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Page Intro */}
      <section className="border-b border-[#E2E6EC] bg-[#F4F6F9] py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Sales" }]} />
          <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#111418] sm:text-5xl">
            Floor Machinery, Tooling &amp; Chemicals
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#374151]">
            Litec Machinery supplies industrial floor grinders, scarifiers, strippers, power trowels, laser screeds, HEPA dust extraction systems, diamond consumables, and surface chemicals across Peninsular Malaysia. Ready-stock inventory supports warehouse pickup or direct delivery.
          </p>

          {/* Jump Nav */}
          <div className="mt-7 flex flex-wrap gap-2.5">
            {salesCategories.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.slug}`}
                className="inline-flex min-h-[40px] items-center rounded border border-[#D5DDE7] bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#0B2545] transition-colors hover:border-[#0B2545] hover:bg-[#0B2545] hover:text-white"
              >
                {cat.shortTitle}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Machine & Tooling Selection Matrix (GEO/AEO Extractable Table) */}
      <section className="bg-white py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-[#111418]">
            Quick Job-Site Equipment Selection Guide
          </h2>
          <div className="mt-5 overflow-x-auto rounded-md border border-[#D5DDE7]">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead className="bg-[#0B2545] text-xs uppercase tracking-wider text-white">
                <tr>
                  <th className="px-4 py-3.5">Floor Application</th>
                  <th className="px-4 py-3.5">Recommended Machinery</th>
                  <th className="px-4 py-3.5">Tooling / Chemicals</th>
                  <th className="px-4 py-3.5">Power Supply</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E6EC]">
                {salesReferenceTable.map((row) => (
                  <tr key={row.task} className="bg-white even:bg-[#F4F6F9]">
                    <td className="px-4 py-3.5 font-semibold text-[#111418]">{row.task}</td>
                    <td className="px-4 py-3.5 text-[#374151]">{row.recommendedMachine}</td>
                    <td className="px-4 py-3.5 text-[#374151]">{row.toolingOrChemical}</td>
                    <td className="px-4 py-3.5 text-[#525D6B]">{row.powerOption}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* All 6 Product Categories */}
      <div className="divide-y divide-[#E2E6EC]">
        {salesCategories.map((cat, idx) => (
          <section
            key={cat.id}
            id={cat.slug}
            className={idx % 2 === 0 ? "bg-[#F4F6F9] py-14" : "bg-white py-14"}
          >
            <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
              <div className="max-w-3xl space-y-3">
                <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-[#111418]">
                  {cat.title}
                </h2>
                <p className="text-base leading-relaxed text-[#374151]">
                  {cat.directAnswer}
                </p>
              </div>

              <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {cat.subItems.map((item) => {
                  const media = mediaAssets[item.imageKey];
                  const waUrl = buildWhatsAppUrl(
                    siteConfig.primaryContact.whatsappNumber,
                    item.whatsappPrompt
                  );
                  return (
                    <article
                      key={item.id}
                      className="flex flex-col justify-between overflow-hidden rounded-md border border-[#D5DDE7] bg-white"
                    >
                      <div>
                        <div className="relative aspect-[16/10] overflow-hidden bg-white">
                          <Image
                            src={media.src}
                            alt={media.alt}
                            fill
                            sizes="(max-width: 768px) 100vw, 400px"
                            className="object-cover"
                          />
                        </div>
                        <div className="space-y-2.5 p-5">
                          <h3 className="font-display text-xl font-bold text-[#111418]">
                            {item.name}
                          </h3>
                          <p className="text-sm leading-relaxed text-[#374151]">
                            {item.description}
                          </p>
                          {item.models && item.models.length > 0 && (
                            <ul className="space-y-1 border-t border-[#E2E6EC] pt-2.5 text-xs text-[#525D6B]">
                              {item.models.map((m) => (
                                <li key={m}>• {m}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                      <div className="border-t border-[#E2E6EC] px-5 py-3.5">
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] w-full items-center justify-center rounded bg-[#E0B422] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#111418] transition-colors hover:bg-[#C89D18]"
                        >
                          Enquire on WhatsApp →
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        ))}
      </div>

      <BranchCtaStrip
        title="Need Help Sizing a Machine or Diamond Bond?"
        subtitle="Send a photo of your floor slab, DB power box, and coating type—our team recommends the exact grinder, scarifier, tooling, or chemical system."
        prefillMessage="Hi Litec Machinery, I need help selecting the right floor machine / tooling / chemical for my project."
      />
    </>
  );
}
