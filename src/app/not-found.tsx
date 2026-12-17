import React from "react";
import Link from "next/link";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";

export default function NotFound() {
  const waHref = buildWhatsAppUrl(
    siteConfig.primaryContact.whatsappNumber,
    "Hi Litec Machinery, I need help finding a floor machine or service."
  );

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-2xl space-y-5 px-4 text-center sm:px-6">
        <p className="text-xs font-bold uppercase tracking-widest text-[#007C70]">
          Page Not Found
        </p>
        <h1 className="font-display text-4xl font-extrabold uppercase text-[#111418]">
          404 — Page Not Found
        </h1>
        <p className="text-base text-[#374151]">
          The page you requested has moved or is unavailable. Browse our machinery sales, rental fleet, or message our team directly.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center rounded bg-[#0B2545] px-6 py-3 text-sm font-bold text-white hover:bg-[#111418]"
          >
            Back to Homepage
          </Link>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center rounded bg-[#E0B422] px-6 py-3 text-sm font-bold text-[#111418] hover:bg-[#C89D18]"
          >
            WhatsApp Litec →
          </a>
        </div>
      </div>
    </section>
  );
}
