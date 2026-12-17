import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE_URL, buildWhatsAppUrl, siteConfig } from "@/data/site";
import { mediaAssets } from "@/data/media";
import { blogArticles } from "@/data/faqs";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export function generateStaticParams() {
  return blogArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = blogArticles.find((a) => a.slug === slug);
  if (!article) {
    return {};
  }
  const media = mediaAssets[article.imageKey];
  return buildPageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/blog/${article.slug}/`,
    imagePath: media.src,
    absoluteTitle: true,
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = blogArticles.find((a) => a.slug === slug);
  if (!article) {
    notFound();
  }

  const media = mediaAssets[article.imageKey];
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Guides", path: "/blog/" },
    { name: article.title, path: `/blog/${article.slug}/` },
  ]);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    image: `${SITE_URL}${media.src}`,
    author: {
      "@type": "Organization",
      name: siteConfig.legalName,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.legalName,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}${siteConfig.logoFullPath}`,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbJsonLd, articleJsonLd]),
        }}
      />

      <article className="bg-white py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Guides", href: "/blog/" },
              { label: article.title },
            ]}
          />
          <p className="text-xs font-bold uppercase tracking-wider text-[#007C70]">
            {article.category} · {article.publishedAt} · {article.readTime}
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold leading-tight text-[#111418] sm:text-4xl">
            {article.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#374151]">
            {article.excerpt}
          </p>

          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-md border border-[#D5DDE7] bg-[#F4F6F9]">
            <Image
              src={media.src}
              alt={media.alt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>

          <div className="mt-10 space-y-8">
            {article.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3">
                <h2 className="font-display text-2xl font-bold text-[#0B2545]">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p) => (
                  <p key={p} className="text-base leading-relaxed text-[#374151]">
                    {p}
                  </p>
                ))}
                {sec.bullets && (
                  <ul className="space-y-2 rounded-md border border-[#D5DDE7] bg-[#F4F6F9] p-5 text-sm leading-relaxed text-[#111418]">
                    {sec.bullets.map((b) => (
                      <li key={b}>• {b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-md border border-[#D5DDE7] bg-[#0B2545] p-6 text-white">
            <div className="space-y-1">
              <p className="font-display text-xl font-bold">
                Need Machinery Advice for Your Job Site?
              </p>
              <p className="text-sm text-[#CBD5E1]">
                WhatsApp our team with floor area, power supply, and coating details.
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(
                siteConfig.primaryContact.whatsappNumber,
                `Hi Litec, I read "${article.title}" and would like project advice.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center rounded bg-[#E0B422] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#111418] hover:bg-[#C89D18]"
            >
              WhatsApp Litec →
            </a>
          </div>

          <div className="mt-8">
            <Link href="/blog/" className="text-sm font-semibold text-[#0B2545] hover:underline">
              ← Back to All Guides
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
