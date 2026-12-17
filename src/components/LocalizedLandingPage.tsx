import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";
import { mediaAssets } from "@/data/media";
import { translations } from "@/data/translations";

export function LocalizedLandingPage({ lang }: { lang: "ms" | "zh" }) {
  const copy = translations[lang];
  const waHref = buildWhatsAppUrl(
    siteConfig.primaryContact.whatsappNumber,
    lang === "ms"
      ? "Hi Litec Machinery, saya ingin bertanya tentang jualan, sewaan atau servis jentera lantai."
      : "您好 Litec Machinery，我想咨询地坪机器销售、租赁或维修服务。"
  );

  return (
    <>
      <section className="relative min-h-[460px] overflow-hidden bg-[#071A33] text-white lg:min-h-[520px]">
        <Image
          src={mediaAssets.heroGrinder.src}
          alt={mediaAssets.heroGrinder.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#071A33]/92 via-[#0B2545]/75 to-transparent"
          aria-hidden="true"
        />
        <div className="relative mx-auto flex min-h-[460px] max-w-[1280px] items-center px-4 py-14 sm:px-6 lg:min-h-[520px]">
          <div className="max-w-2xl space-y-5">
            <p className="inline-block rounded bg-[#071A33]/70 px-2.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#5CE1D2] sm:text-sm">
              {copy.heroEyebrow} · {siteConfig.shortName}
            </p>
            <h1 className="font-display text-3xl font-extrabold uppercase leading-[1.08] tracking-tight text-white sm:text-5xl">
              {copy.heroTitle}
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[#E2E8F0] sm:text-lg">
              {copy.heroSubtitle}
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-1">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center rounded bg-[#E0B422] px-7 py-3.5 text-base font-bold text-[#111418] transition-colors hover:bg-[#C89D18]"
              >
                {copy.primaryCta}
              </a>
              <Link
                href="/sales/"
                className="inline-flex items-center gap-2 text-base font-semibold text-white underline decoration-white/50 underline-offset-8 hover:decoration-[#E0B422]"
              >
                <span>{copy.secondaryCta}</span>
                <ArrowRight className="h-4 w-4 text-[#E0B422]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-[#111418]">
            {copy.pillarsTitle}
          </h2>
          <div className="mt-8 grid gap-7 md:grid-cols-3">
            {copy.pillars.map((pillar) => (
              <div
                key={pillar.href}
                className="flex flex-col justify-between rounded-md border border-[#D5DDE7] bg-[#F4F6F9] p-6"
              >
                <div className="space-y-3">
                  <h3 className="font-display text-2xl font-bold text-[#0B2545]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#374151]">
                    {pillar.desc}
                  </p>
                </div>
                <Link
                  href={pillar.href}
                  className="mt-6 inline-block text-sm font-bold text-[#0B2545] hover:underline"
                >
                  {pillar.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#E2E6EC] bg-[#F4F6F9] py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-[#111418]">
              {copy.branchesTitle}
            </h2>
            <Link href="/" className="text-sm font-semibold text-[#0B2545] hover:underline">
              {copy.switchToEn} →
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {siteConfig.branches.map((branch) => (
              <div key={branch.id} className="rounded-md border border-[#D5DDE7] bg-white p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[#007C70]">
                  {branch.regionTag} · {branch.establishedYear}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-[#111418]">
                  {branch.label}
                </h3>
                <p className="mt-2 text-sm text-[#374151]">{branch.address}</p>
                <div className="mt-4 space-y-1.5 text-sm">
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
      </section>
    </>
  );
}
