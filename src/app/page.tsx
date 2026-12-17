import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, Play, Wrench } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";
import { mediaAssets } from "@/data/media";
import { salesCategories } from "@/data/sales";
import { projectShowcaseItems } from "@/data/projects";
import { blogArticles, homeFaqs } from "@/data/faqs";
import { buildFaqJsonLd, buildPageMetadata } from "@/lib/seo";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata = buildPageMetadata({
  title: "Litec Machinery | Concrete Floor Grinders, Rental & Repairs Malaysia",
  description:
    "One-stop flooring machinery supplier in Selangor, Penang & Johor: floor grinders, scarifiers, laser screeds, diamond tooling, rental & repairs.",
  path: "/",
  absoluteTitle: true,
  hreflangHome: true,
});

export default function HomePage() {
  const faqJsonLd = buildFaqJsonLd(homeFaqs);
  const heroWaHref = buildWhatsAppUrl(
    siteConfig.primaryContact.whatsappNumber,
    "Hi Leong / Litec Machinery, I would like to enquire about concrete flooring machinery / rental."
  );

  const featuredProjects = projectShowcaseItems.slice(0, 6);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero Section */}
      <section className="relative min-h-[480px] overflow-hidden bg-[#071A33] text-white lg:min-h-[550px]">
        <Image
          src={mediaAssets.heroGrinder.src}
          alt={mediaAssets.heroGrinder.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#071A33]/95 via-[#0B2545]/82 to-[#071A33]/25"
          aria-hidden="true"
        />
        <div className="relative mx-auto flex min-h-[480px] max-w-[1280px] items-center px-4 py-14 sm:px-6 lg:min-h-[550px]">
          <div className="max-w-2xl space-y-5">
            <p className="inline-block rounded bg-[#071A33]/70 px-2.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#5CE1D2] sm:text-sm">
              Selangor HQ · Penang · Johor · Since 2018
            </p>
            <h1 className="font-display text-4xl font-extrabold uppercase leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-[60px]">
              Concrete Grinding &amp; Surface Prep Machinery
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[#E2E8F0] sm:text-lg">
              Equipment sales, daily-to-monthly rental, diamond tooling, floor chemicals, and workshop repair support across Peninsular Malaysia.
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-1">
              <a
                href={heroWaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center rounded bg-[#E0B422] px-7 py-3.5 text-base font-bold text-[#111418] transition-colors hover:bg-[#C89D18]"
              >
                WhatsApp Leong (+6017-372 9061)
              </a>
              <Link
                href="/sales/"
                className="inline-flex items-center gap-2 text-base font-semibold text-white underline decoration-white/50 underline-offset-8 transition-colors hover:decoration-[#E0B422]"
              >
                <span>Browse Machinery &amp; Tooling</span>
                <ArrowRight className="h-4 w-4 text-[#E0B422]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are + Vision & Mission */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-[#111418] sm:text-4xl">
                Who We Are
              </h2>
              <p className="text-base leading-relaxed text-[#374151]">
                Litec Machinery Sdn. Bhd. provides equipment sales and rental dedicated to concrete polishing, surface preparation, resinous flooring, floor covering, and floor maintenance contractors across Malaysia.
              </p>
              <p className="text-base leading-relaxed text-[#374151]">
                We supply machinery, diamond tooling, and surface chemicals backed by after-sales support—including technical advice, on-site operator training, gearbox and VFD repairs, and custom workshop modifications. Ready stock across our branches supports both prompt delivery and warehouse pickup.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-6">
              <div className="rounded-md border border-[#D5DDE7] bg-[#F4F6F9] p-6">
                <h3 className="font-display text-xl font-bold uppercase text-[#0B2545]">
                  Our Vision
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#374151]">
                  {siteConfig.vision}
                </p>
              </div>
              <div className="rounded-md border border-[#D5DDE7] bg-[#F4F6F9] p-6">
                <h3 className="font-display text-xl font-bold uppercase text-[#0B2545]">
                  Our Mission
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#374151]">
                  {siteConfig.mission}
                </p>
              </div>
            </div>
          </div>

          {/* 4 Core Values */}
          <div className="mt-12 grid gap-6 border-t border-[#E2E6EC] pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.coreValues.map((val) => (
              <div key={val.title} className="space-y-2">
                <div className="flex items-center gap-2 text-[#0B2545]">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#007C70]" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold uppercase">
                    {val.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#374151]">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sales Product Lineup Grid (6 Categories) */}
      <section className="border-t border-[#E2E6EC] bg-[#F4F6F9] py-14 sm:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-[#111418] sm:text-4xl">
                Machinery, Tooling &amp; Chemicals for Sale
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#374151] sm:text-base">
                Ready-stock industrial grinders, scarifiers, scrapers, laser screeds, HEPA dust collectors, diamond consumables, and surface treatments.
              </p>
            </div>
            <Link
              href="/sales/"
              className="shrink-0 text-sm font-semibold text-[#0B2545] hover:underline"
            >
              View Full Sales Catalogue →
            </Link>
          </div>

          <div className="mt-9 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {salesCategories.map((cat) => {
              const media = mediaAssets[cat.heroImageKey];
              return (
                <Link
                  key={cat.id}
                  href={`/sales/#${cat.slug}`}
                  className="group block overflow-hidden rounded-md border border-[#D5DDE7] bg-white transition-shadow hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-white">
                    <Image
                      src={media.src}
                      alt={media.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="space-y-2 p-5">
                    <h3 className="font-display text-xl font-bold uppercase text-[#111418] group-hover:text-[#0B2545]">
                      {cat.shortTitle}
                    </h3>
                    <p className="line-clamp-2 text-sm text-[#525D6B]">
                      {cat.summary}
                    </p>
                    <p className="pt-1 text-xs font-bold uppercase tracking-wider text-[#007C70]">
                      {cat.subItems.length} product groups →
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Rental & Repair Overview */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1280px] space-y-12 px-4 sm:px-6">
          {/* Rental */}
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-[#111418] sm:text-4xl">
                Flexible Rental — Save Up to 40%
              </h2>
              <p className="text-base leading-relaxed text-[#374151]">
                Rent pre-inspected floor grinders, scarifiers, strippers, power trowels, and HEPA vacuums without tying up project capital. Available in <strong>Daily</strong>, <strong>Weekly (Save 20%)</strong>, and <strong>Monthly (Save 40%)</strong> plans.
              </p>
              <ul className="space-y-2 text-sm text-[#374151]">
                <li>• Zero delivery fee on Puchong / branch warehouse self-pickup with machine briefing</li>
                <li>• Nationwide lorry dispatch with free on-site operator training</li>
                <li>• On-site breakdown repair or replacement unit swap to protect your schedule</li>
              </ul>
              <div className="pt-2">
                <Link
                  href="/rental/"
                  className="inline-flex min-h-[44px] items-center justify-center rounded bg-[#0B2545] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#111418]"
                >
                  Explore Rental Fleet &amp; 4-Step Process →
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-[#D5DDE7] bg-[#F4F6F9]">
                <Image
                  src={mediaAssets.floorScarifier.src}
                  alt={mediaAssets.floorScarifier.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Repair */}
          <div className="grid items-center gap-10 border-t border-[#E2E6EC] pt-12 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-[#D5DDE7] bg-[#F4F6F9]">
                <Image
                  src={mediaAssets.workshopRepairTechs.src}
                  alt={mediaAssets.workshopRepairTechs.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="order-1 space-y-4 lg:order-2 lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#007C70]">
                <Wrench className="h-4 w-4" aria-hidden="true" />
                <span>In-House Workshop &amp; Mobile Technicians</span>
              </div>
              <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-[#111418] sm:text-4xl">
                Repair, Overhauls &amp; Ready-Stock Spare Parts
              </h2>
              <p className="text-base leading-relaxed text-[#374151]">
                From gearbox rebuilds and single-phase / 3-phase VFD troubleshooting to custom lathe shaft modifications and ready-stock rubber couplers—we service machines bought from Litec or elsewhere.
              </p>
              <div className="pt-2">
                <Link
                  href="/repair-maintenance/"
                  className="inline-flex items-center gap-2 text-base font-bold text-[#0B2545] hover:underline"
                >
                  <span>View Repair &amp; Spare Parts Support</span>
                  <ArrowRight className="h-4 w-4 text-[#007C70]" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Showcase Video Grid */}
      <section className="border-t border-[#E2E6EC] bg-[#F4F6F9] py-14 sm:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-[#111418] sm:text-4xl">
                Project Showcase in Action
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#374151] sm:text-base">
                Real job-site demonstrations across epoxy removal, thick PU scraping, pebblewash milling, tile stripping, and high-output grinding.
              </p>
            </div>
            <Link href="/projects/" className="shrink-0 text-sm font-semibold text-[#0B2545] hover:underline">
              All 9 Project Videos →
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((proj) => {
              const media = mediaAssets[proj.imageKey];
              return (
                <Link
                  key={proj.id}
                  href={`/projects/#${proj.id}`}
                  className="group overflow-hidden rounded-md border border-[#D5DDE7] bg-white transition-shadow hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#111418]">
                    <Image
                      src={media.src}
                      alt={media.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded bg-[#071A33]/90 px-2.5 py-1 text-xs font-semibold text-white">
                      <Play className="h-3.5 w-3.5 text-[#E0B422]" aria-hidden="true" />
                      <span>Watch Short</span>
                    </span>
                  </div>
                  <div className="p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#007C70]">
                      {proj.application}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#111418] group-hover:text-[#0B2545]">
                      {proj.title}
                    </h3>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Milestones & Machinery Brands */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1280px] space-y-14 px-4 sm:px-6">
          {/* Milestones */}
          <div>
            <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-[#111418]">
              Expansion Across Malaysia (2018 – 2026)
            </h2>
            <div className="mt-7 grid gap-6 md:grid-cols-3">
              {siteConfig.milestones.map((m) => (
                <div
                  key={m.year}
                  className="rounded-md border border-[#D5DDE7] bg-[#F4F6F9] p-6"
                >
                  <p className="font-display text-3xl font-extrabold text-[#0B2545]">
                    {m.year}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#111418]">
                    {m.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#374151]">
                    {m.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Supplied Machinery Brands */}
          <div className="border-t border-[#E2E6EC] pt-12">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-[#111418] sm:text-3xl">
                Equipment &amp; Flooring Brands We Supply &amp; Service
              </h2>
              <p className="mt-2 text-sm text-[#525D6B]">
                Working across established global and regional concrete preparation manufacturers supplied in our rental and sales fleet.
              </p>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {siteConfig.suppliedBrands.map((brand) => (
                <div
                  key={brand.name}
                  className="rounded-md border border-[#D5DDE7] bg-white p-4"
                >
                  <p className="font-display text-xl font-extrabold tracking-wide text-[#0B2545]">
                    {brand.name}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#525D6B]">
                    {brand.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 3 Branches Quick Directory */}
          <div className="border-t border-[#E2E6EC] pt-12">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-[#111418] sm:text-3xl">
                Branches &amp; Direct Sales Contacts
              </h2>
              <Link href="/contact/" className="text-sm font-semibold text-[#0B2545] hover:underline">
                Full Contact Directory →
              </Link>
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {siteConfig.branches.map((branch) => (
                <div key={branch.id} className="rounded-md border border-[#D5DDE7] bg-[#F4F6F9] p-6">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#007C70]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>{branch.regionTag}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-[#111418]">
                    {branch.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#374151]">
                    {branch.address}
                  </p>
                  <div className="mt-4 space-y-1.5 border-t border-[#D5DDE7] pt-3 text-sm">
                    {branch.contacts.map((c) => (
                      <p key={`${branch.id}-${c.phoneDisplay}`} className="tabular-nums">
                        <span className="font-medium text-[#111418]">{c.name}: </span>
                        <a
                          href={c.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#0B2545] hover:underline"
                        >
                          {c.phoneDisplay}
                        </a>
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Practical Flooring Guides */}
      <section className="border-t border-[#E2E6EC] bg-[#F4F6F9] py-14 sm:py-16">
        <div className="mx-auto max-w-[1280px] space-y-8 px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-[#111418]">
              Practical Surface Prep Guides
            </h2>
            <Link href="/blog/" className="text-sm font-semibold text-[#0B2545] hover:underline">
              All Technical Guides →
            </Link>
          </div>
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {blogArticles.map((guide) => {
              const media = mediaAssets[guide.imageKey];
              return (
                <Link
                  key={guide.slug}
                  href={`/blog/${guide.slug}/`}
                  className="group block space-y-2.5"
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-[#D5DDE7] bg-white">
                    <Image
                      src={media.src}
                      alt={media.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#007C70]">
                    {guide.category} · {guide.readTime}
                  </p>
                  <h3 className="font-display text-xl font-bold leading-snug text-[#111418] group-hover:text-[#0B2545]">
                    {guide.title}
                  </h3>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Common Questions */}
      <section className="border-t border-[#E2E6EC] bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-[#111418]">
              Common Questions
            </h2>
            <div className="mt-6">
              <FaqAccordion items={homeFaqs} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
