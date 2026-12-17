import React from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";
import { mediaAssets } from "@/data/media";
import { projectShowcaseItems } from "@/data/projects";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BranchCtaStrip } from "@/components/BranchCtaStrip";

export const metadata = buildPageMetadata({
  title: "Project Showcase Videos — Flooring Machinery in Action",
  description:
    "Watch CFS N-63, CFS N-70, Karva KVG-17E, KYQ-688, GD250, XTS-VSHD, Linax F-22 & MKX-JHS removing epoxy, coatings, pebblewash & tiles on site.",
  path: "/projects/",
  imagePath: "/images/litec/proj-cfs-n70.webp",
});

export default function ProjectsPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Project Showcase", path: "/projects/" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-[#E2E6EC] bg-[#F4F6F9] py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Project Showcase" }]}
          />
          <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#111418] sm:text-5xl">
            Job-Site Project Showcase
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#374151]">
            Watch real floor preparation and removal demonstrations filmed with Litec Machinery units across epoxy stripping, thick coating scraping, edge grinding, pebblewash milling, tile removal, and industrial concrete polishing.
          </p>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {projectShowcaseItems.map((proj) => {
              const media = mediaAssets[proj.imageKey];
              const waUrl = buildWhatsAppUrl(
                siteConfig.primaryContact.whatsappNumber,
                `Hi Litec, I watched the ${proj.model} showcase (${proj.application}) and would like to enquire about purchase or rental.`
              );
              return (
                <article
                  key={proj.id}
                  id={proj.id}
                  className="flex flex-col justify-between overflow-hidden rounded-md border border-[#D5DDE7] bg-[#F4F6F9]"
                >
                  <div>
                    <a
                      href={proj.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative block aspect-[16/10] overflow-hidden bg-[#111418]"
                    >
                      <Image
                        src={media.src}
                        alt={media.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 400px"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded bg-[#071A33]/90 px-3 py-1.5 text-xs font-bold text-white">
                        <Play className="h-3.5 w-3.5 text-[#E0B422]" aria-hidden="true" />
                        <span>Watch on YouTube</span>
                      </span>
                    </a>
                    <div className="space-y-3 p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#007C70]">
                          {proj.application}
                        </span>
                        <span className="rounded bg-[#0B2545] px-2 py-0.5 text-xs font-bold text-white">
                          {proj.model}
                        </span>
                      </div>
                      <h2 className="font-display text-xl font-bold text-[#111418]">
                        {proj.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-[#374151]">
                        {proj.summary}
                      </p>
                      <ul className="space-y-1 text-xs text-[#525D6B]">
                        {proj.specs.map((s) => (
                          <li key={s}>• {s}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="border-t border-[#D5DDE7] bg-white px-5 py-3.5">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] w-full items-center justify-center rounded bg-[#E0B422] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#111418] hover:bg-[#C89D18]"
                    >
                      Enquire {proj.model} (Buy / Rent) →
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <BranchCtaStrip
        title="Want a Live Machine Demo Before Committing?"
        subtitle="Visit our Bandar Bukit Puchong showroom or request a job-site recommendation matched to your floor coating or slab condition."
        prefillMessage="Hi Litec, I would like to arrange a live demo / consultation for one of your machines."
      />
    </>
  );
}
