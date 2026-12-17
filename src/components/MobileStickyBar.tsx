"use client";

import React from "react";
import { MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";

export function MobileStickyBar() {
  const waHref = buildWhatsAppUrl(
    siteConfig.primaryContact.whatsappNumber,
    "Hi Litec Machinery, I would like to enquire about machinery sales, rental, or repair."
  );

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#D5DDE7] bg-white/95 px-3 py-2 backdrop-blur sm:hidden">
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded bg-[#E0B422] px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#111418]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp HQ</span>
        </a>
        <a
          href={siteConfig.office.landlineHref}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded bg-[#0B2545] px-3 py-2 text-xs font-bold uppercase tracking-wider text-white"
        >
          <Phone className="h-4 w-4 text-[#00A896]" aria-hidden="true" />
          <span>Call Office</span>
        </a>
      </div>
    </div>
  );
}
