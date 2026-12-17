import React from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";
import { mediaAssets } from "@/data/media";
import {
  rentalFleetGroups,
  rentalLogistics,
  rentalSteps,
  rentalTiers,
} from "@/data/rental";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BranchCtaStrip } from "@/components/BranchCtaStrip";

export const metadata = buildPageMetadata({
  title: "Concrete Grinder, Scarifier & Power Trowel Rental Malaysia",
  description:
    "Daily, Weekly (Save 20%) & Monthly (Save 40%) floor machinery rental across Malaysia. Free warehouse pickup or delivery with on-site operator training.",
  path: "/rental/",
  imagePath: "/images/litec/cat-floor-scarifier.webp",
});

export default function RentalPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Rental", path: "/rental/" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-[#E2E6EC] bg-[#F4F6F9] py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Rental" }]} />
          <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#111418] sm:text-5xl">
            Floor Machinery Rental in Malaysia
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#374151]">
            Litec Machinery rents serviced concrete grinders, scarifiers, floor strippers, concrete cutters, power trowels, and HEPA dust collectors across Peninsular Malaysia. Choose Daily, Weekly (Save 20%), or Monthly (Save 40%) plans backed by free pre-rental consultation, warehouse self-pickup, or site delivery with free operator training.
          </p>
        </div>
      </section>

      {/* Flexible Rental Packages */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-[#111418]">
            Flexible Rental Packages
          </h2>
          <div className="mt-7 grid gap-6 md:grid-cols-3">
            {rentalTiers.map((tier) => (
              <div
                key={tier.id}
                className="flex flex-col justify-between rounded-md border border-[#D5DDE7] bg-[#F4F6F9] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-2xl font-bold text-[#0B2545]">
                      {tier.duration}
                    </span>
                    {tier.badge && (
                      <span className="rounded bg-[#E0B422] px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#111418]">
                        {tier.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 font-semibold text-[#111418]">{tier.headline}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#374151]">
                    {tier.description}
                  </p>
                </div>
                <a
                  href={buildWhatsAppUrl(
                    siteConfig.primaryContact.whatsappNumber,
                    `Hi Litec, I would like to check ${tier.duration} rates and machine availability.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#0B2545] hover:underline"
                >
                  <span>Request {tier.duration} Quote</span>
                  <ArrowRight className="h-4 w-4 text-[#007C70]" aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Available Rental Fleet */}
      <section className="border-t border-[#E2E6EC] bg-[#F4F6F9] py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-[#111418]">
            Available Rental Fleet
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#374151] sm:text-base">
            Every machine is serviced and inspected before dispatch, ready to pair with the exact diamond tooling or cutters your slab requires.
          </p>

          <div className="mt-8 grid gap-7 lg:grid-cols-3">
            {rentalFleetGroups.map((group) => {
              const media = mediaAssets[group.imageKey];
              const waUrl = buildWhatsAppUrl(
                siteConfig.primaryContact.whatsappNumber,
                group.whatsappPrompt
              );
              return (
                <article
                  key={group.id}
                  className="flex flex-col justify-between overflow-hidden rounded-md border border-[#D5DDE7] bg-white"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-white">
                      <Image
                        src={media.src}
                        alt={media.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 400px"
                        className="object-cover"
                      />
                    </div>
                    <div className="space-y-3 p-6">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#007C70]">
                        {group.subtitle}
                      </p>
                      <h3 className="font-display text-2xl font-bold text-[#111418]">
                        {group.title}
                      </h3>
                      <ul className="space-y-1.5 text-sm text-[#374151]">
                        {group.machines.map((m) => (
                          <li key={m}>• {m}</li>
                        ))}
                      </ul>
                      <p className="border-t border-[#E2E6EC] pt-3 text-xs leading-relaxed text-[#525D6B]">
                        {group.notes}
                      </p>
                    </div>
                  </div>
                  <div className="border-t border-[#E2E6EC] px-6 py-4">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] w-full items-center justify-center rounded bg-[#E0B422] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#111418] hover:bg-[#C89D18]"
                    >
                      Check Rental Availability →
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pickup, Nationwide Delivery & On-Site Training */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-[#111418]">
            Pickup, Nationwide Delivery &amp; On-Site Support
          </h2>
          <div className="mt-7 grid gap-6 md:grid-cols-3">
            {rentalLogistics.map((item) => (
              <div
                key={item.title}
                className="rounded-md border border-[#D5DDE7] bg-[#F4F6F9] p-6"
              >
                <CheckCircle2 className="h-6 w-6 text-[#007C70]" aria-hidden="true" />
                <h3 className="mt-3 font-display text-xl font-bold text-[#0B2545]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#374151]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Rental Process */}
      <section className="border-t border-[#E2E6EC] bg-[#F4F6F9] py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-[#111418]">
            How to Rent (4-Step Process)
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {rentalSteps.map((s) => (
              <div
                key={s.step}
                className="relative rounded-md border border-[#D5DDE7] bg-white p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded bg-[#0B2545] font-display text-lg font-extrabold text-[#E0B422]">
                  {s.step}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-[#111418]">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#374151]">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BranchCtaStrip
        title="Ready to Book Your Rental Machine?"
        subtitle="Tell us your floor area, slab coating, power supply (1PH or 3PH), and job dates—we will send availability and rental rates immediately."
        prefillMessage="Hi Litec, I would like to book a floor machine rental. Here are my job details:"
      />
    </>
  );
}
