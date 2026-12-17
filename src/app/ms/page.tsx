import React from "react";
import { buildPageMetadata } from "@/lib/seo";
import { LocalizedLandingPage } from "@/components/LocalizedLandingPage";

export const metadata = buildPageMetadata({
  title: "Litec Machinery | Jualan & Sewaan Jentera Lantai Konkrit Malaysia",
  description:
    "Pembekal pengisar lantai konkrit, scarifier, trowel kuasa, mata berlian, sewaan harian hingga bulanan dan servis baiki di Selangor, Penang & Johor.",
  path: "/ms/",
  absoluteTitle: true,
  locale: "ms_MY",
  hreflangHome: true,
});

export default function MalayHomePage() {
  return <LocalizedLandingPage lang="ms" />;
}
