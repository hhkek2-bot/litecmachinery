import React from "react";
import Image from "next/image";
import Link from "next/link";
import { mediaAssets } from "@/data/media";
import { blogArticles } from "@/data/faqs";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildPageMetadata({
  title: "Practical Concrete Grinding & Surface Prep Guides",
  description:
    "Contractor guides on floor grinder vs scarifier selection, single-phase vs 3-phase power planning & preventive grinder checks in Malaysia.",
  path: "/blog/",
});

export default function BlogIndexPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Guides", path: "/blog/" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-[#E2E6EC] bg-[#F4F6F9] py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Guides" }]} />
          <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#111418] sm:text-5xl">
            Practical Surface Prep Guides
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#374151]">
            Technical reference articles written for Malaysian flooring contractors, site supervisors, and maintenance teams.
          </p>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {blogArticles.map((article) => {
              const media = mediaAssets[article.imageKey];
              return (
                <Link
                  key={article.slug}
                  href={`/blog/${article.slug}/`}
                  className="group flex flex-col overflow-hidden rounded-md border border-[#D5DDE7] bg-[#F4F6F9]"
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
                    <p className="text-xs font-bold uppercase tracking-wider text-[#007C70]">
                      {article.category} · {article.readTime}
                    </p>
                    <h2 className="font-display text-xl font-bold leading-snug text-[#111418] group-hover:text-[#0B2545]">
                      {article.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-[#374151]">
                      {article.excerpt}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
