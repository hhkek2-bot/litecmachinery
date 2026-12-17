"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/faqs";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#D5DDE7] border-y border-[#D5DDE7]">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 py-4 text-left font-semibold text-[#111418] hover:text-[#0B2545]"
            >
              <span>{item.question}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#525D6B] transition-transform ${
                  isOpen ? "rotate-180 text-[#0B2545]" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="pb-4 pr-8 text-sm leading-relaxed text-[#374151]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
