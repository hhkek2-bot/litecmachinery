import React from "react";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";

interface BranchCtaStripProps {
  title: string;
  subtitle: string;
  prefillMessage: string;
}

export function BranchCtaStrip({
  title,
  subtitle,
  prefillMessage,
}: BranchCtaStripProps) {
  const centralWa = buildWhatsAppUrl(
    siteConfig.primaryContact.whatsappNumber,
    prefillMessage
  );
  const penangWa = buildWhatsAppUrl(
    siteConfig.branches[1].contacts[0].phoneDisplay,
    prefillMessage
  );

  return (
    <section className="border-t border-[#D5DDE7] bg-[#0B2545] py-12 text-white">
      <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-2xl font-bold uppercase tracking-tight sm:text-3xl">
            {title}
          </h2>
          <p className="text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
            {subtitle}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={centralWa}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center rounded bg-[#E0B422] px-6 py-3 text-sm font-bold text-[#111418] transition-colors hover:bg-[#C89D18]"
          >
            WhatsApp Central / HQ (Leong)
          </a>
          <a
            href={penangWa}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center rounded border border-white/30 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#00A896] hover:text-[#00A896]"
          >
            WhatsApp Penang (Angie)
          </a>
        </div>
      </div>
    </section>
  );
}
