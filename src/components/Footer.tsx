import React from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-[#E2E6EC] bg-[#071A33] text-white">
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & About */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="rounded bg-white p-1.5">
                <Image
                  src={siteConfig.logoWordmarkPath}
                  alt="Litec Machinery Sdn. Bhd."
                  width={120}
                  height={54}
                  className="h-8 w-auto object-contain"
                />
              </div>
            </div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#00A896]">
              {siteConfig.legalName}
            </p>
            <p className="text-xs leading-relaxed text-[#CBD5E1]">
              {siteConfig.aboutSummary}
            </p>
            <div className="space-y-1 text-xs text-[#CBD5E1]">
              <p>
                Office:{" "}
                <a href={siteConfig.office.landlineHref} className="tabular-nums hover:text-white">
                  {siteConfig.office.landlineDisplay}
                </a>{" "}
                · Hotline:{" "}
                <a href={siteConfig.office.hotlineHref} className="tabular-nums hover:text-white">
                  {siteConfig.office.hotlineDisplay}
                </a>
              </p>
              <p>
                Email:{" "}
                <a href={siteConfig.office.hqEmailHref} className="hover:text-[#E0B422]">
                  {siteConfig.office.hqEmail}
                </a>
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-1 text-xs">
              {siteConfig.social.map((soc) => (
                <a
                  key={soc.label}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#CBD5E1] underline decoration-white/25 underline-offset-4 hover:text-[#E0B422]"
                >
                  {soc.label}
                </a>
              ))}
            </div>
          </div>

          {/* Services & Catalogue */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
              Solutions
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#E2E8F0] transition-colors hover:text-[#E0B422]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              {siteConfig.webstore.enabled && siteConfig.webstore.storeUrl && (
                <li>
                  <a
                    href={siteConfig.webstore.storeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E0B422] transition-colors hover:underline"
                  >
                    Online Webstore →
                  </a>
                </li>
              )}
            </ul>

            <h3 className="mt-7 text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
              Company
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              {siteConfig.footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#E2E8F0] transition-colors hover:text-[#E0B422]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Branches */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
              Branches
            </h3>
            <div className="space-y-4 text-xs text-[#CBD5E1]">
              {siteConfig.branches.map((branch) => (
                <div key={branch.id}>
                  <p className="font-semibold text-white">{branch.label}</p>
                  <p className="mt-0.5 leading-relaxed">{branch.address}</p>
                  <a
                    href={branch.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-[#00A896] hover:underline"
                  >
                    Google Maps →
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Direct WhatsApp & Sales Contacts */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
              Direct Contacts
            </h3>
            <div className="space-y-3.5 text-xs text-[#CBD5E1]">
              <div>
                <p className="font-semibold text-white">Selangor HQ &amp; Nationwide</p>
                {siteConfig.branches[0].contacts.map((c) => (
                  <p key={c.phoneDisplay} className="mt-1 tabular-nums">
                    <span>{c.name}: </span>
                    <a href={c.phoneHref} className="hover:text-white">
                      {c.phoneDisplay}
                    </a>{" "}
                    ·{" "}
                    <a
                      href={c.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#E0B422] hover:underline"
                    >
                      WhatsApp
                    </a>
                  </p>
                ))}
              </div>
              <div>
                <p className="font-semibold text-white">Penang Branch</p>
                {siteConfig.branches[1].contacts.map((c) => (
                  <p key={`${c.name}-${c.phoneDisplay}`} className="mt-1 tabular-nums">
                    <span>{c.name}: </span>
                    <a href={c.phoneHref} className="hover:text-white">
                      {c.phoneDisplay}
                    </a>{" "}
                    ·{" "}
                    <a
                      href={c.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#E0B422] hover:underline"
                    >
                      WhatsApp
                    </a>
                  </p>
                ))}
              </div>
              <div>
                <p className="font-semibold text-white">Johor Branch (Senai)</p>
                <p className="mt-1 tabular-nums">
                  <span>{siteConfig.branches[2].contacts[0].name}: </span>
                  <a
                    href={siteConfig.branches[2].contacts[0].phoneHref}
                    className="hover:text-white"
                  >
                    {siteConfig.branches[2].contacts[0].phoneDisplay}
                  </a>{" "}
                  ·{" "}
                  <a
                    href={siteConfig.branches[2].contacts[0].whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E0B422] hover:underline"
                  >
                    WhatsApp
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-[#94A3B8] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.</p>
          <div aria-label="Language options" className="flex flex-wrap items-center gap-3 text-[#CBD5E1]">
            <Link href="/" className="transition-colors hover:text-[#E0B422]">
              English
            </Link>
            <span className="text-[#525D6B]">·</span>
            <Link href="/ms/" className="transition-colors hover:text-[#E0B422]">
              Bahasa Malaysia
            </Link>
            <span className="text-[#525D6B]">·</span>
            <Link href="/zh/" className="transition-colors hover:text-[#E0B422]">
              中文
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
