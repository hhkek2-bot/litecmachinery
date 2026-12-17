import React from "react";
import { buildPageMetadata } from "@/lib/seo";
import { LocalizedLandingPage } from "@/components/LocalizedLandingPage";

export const metadata = buildPageMetadata({
  title: "Litec Machinery | 马来西亚地坪研磨机、铣刨机销售与租赁",
  description:
    "雪兰莪蒲种、槟城大山脚与柔佛士乃地坪机械专家：供应混凝土研磨机、铣刨机、除胶铲地机、工业吸尘器、激光整平机与抹光机销售、日租至月租及维修。",
  path: "/zh/",
  absoluteTitle: true,
  locale: "zh_MY",
  hreflangHome: true,
});

export default function ChineseHomePage() {
  return <LocalizedLandingPage lang="zh" />;
}
