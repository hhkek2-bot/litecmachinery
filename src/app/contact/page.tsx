import React from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildPageMetadata({
  title: "Contact Us — Selangor HQ, Penang & Johor Branches",
  description:
    "Contact Litec Machinery Sdn. Bhd. in Puchong Selangor, Bukit Mertajam Penang & Senai Johor. Call +603-5885 1502 or WhatsApp our regional sales teams.",
  path: "/contact/",
});

export default function ContactPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact Us", path: "/contact/" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-[#E2E6EC] bg-[#F4F6F9] py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
          <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#111418] sm:text-5xl">
            Branches &amp; Direct Contacts
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#374151]">
            Reach our regional teams directly via WhatsApp or telephone for machine sales, rental availability, workshop servicing, or branch self-pickup.
          </p>

          <div className="mt-6 flex flex-wrap gap-6 text-sm font-semibold text-[#0B2545]">
            <a href={siteConfig.office.landlineHref} className="inline-flex items-center gap-2 hover:underline">
              <Phone className="h-4 w-4 text-[#007C70]" aria-hidden="true" />
              <span className="tabular-nums">Office: {siteConfig.office.landlineDisplay}</span>
            </a>
            <a href={siteConfig.office.hotlineHref} className="inline-flex items-center gap-2 hover:underline">
              <Phone className="h-4 w-4 text-[#007C70]" aria-hidden="true" />
              <span className="tabular-nums">Hotline: {siteConfig.office.hotlineDisplay}</span>
            </a>
            <a href={siteConfig.office.hqEmailHref} className="inline-flex items-center gap-2 hover:underline">
              <Mail className="h-4 w-4 text-[#007C70]" aria-hidden="true" />
              <span>{siteConfig.office.hqEmail}</span>
            </a>
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-3">
            {siteConfig.branches.map((branch) => (
              <div
                key={branch.id}
                className="flex flex-col justify-between rounded-md border border-[#D5DDE7] bg-[#F4F6F9] p-6"
              >
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#007C70]">
                      {branch.regionTag} · Est. {branch.establishedYear}
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-bold text-[#111418]">
                      {branch.label}
                    </h2>
                  </div>

                  <div className="flex items-start gap-2.5 text-sm text-[#374151]">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0B2545]" aria-hidden="true" />
                    <p>{branch.address}</p>
                  </div>

                  <p className="text-xs text-[#525D6B]">
                    Coverage: {branch.coverageNote}
                  </p>

                  {branch.email && (
                    <p className="text-xs font-medium text-[#0B2545]">
                      Email:{" "}
                      <a href={`mailto:${branch.email}`} className="hover:underline">
                        {branch.email}
                      </a>
                    </p>
                  )}

                  <div className="space-y-3 border-t border-[#D5DDE7] pt-4">
                    {branch.contacts.map((c) => (
                      <div
                        key={`${branch.id}-${c.phoneDisplay}`}
                        className="flex items-center justify-between gap-2 rounded bg-white p-3"
                      >
                        <div>
                          <p className="text-sm font-bold text-[#111418]">{c.name}</p>
                          <p className="text-xs text-[#525D6B]">{c.role}</p>
                          <a
                            href={c.phoneHref}
                            className="text-xs font-semibold tabular-nums text-[#0B2545] hover:underline"
                          >
                            {c.phoneDisplay}
                          </a>
                        </div>
                        <a
                          href={c.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[38px] items-center rounded bg-[#E0B422] px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-[#111418] hover:bg-[#C89D18]"
                        >
                          WhatsApp
                        </a>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href={branch.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded border border-[#0B2545] bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#0B2545] hover:bg-[#0B2545] hover:text-white"
                >
                  Open in Google Maps →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
