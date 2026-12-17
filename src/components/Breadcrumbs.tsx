import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-[#525D6B]">
      {items.map((item, idx) => (
        <React.Fragment key={item.label}>
          {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />}
          {item.href ? (
            <Link href={item.href} className="font-medium hover:text-[#0B2545] hover:underline">
              {item.label}
            </Link>
          ) : (
            <span className="font-semibold text-[#111418]">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}
