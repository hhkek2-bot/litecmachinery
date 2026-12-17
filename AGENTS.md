# Project Instructions (`AGENTS.md`) — Litec Machinery Sdn. Bhd. (`litecmachinery.com`)

> Authoritative operating specification for any engineer, designer, copywriter, or AI coding agent working in `/Users/kekheanhooi/Documents/OpenCode/02-Antbuildz/antbuildz-ai/litec-machinery`.

---

## 1. Business Ground Truth & Strict Anti-Fabrication Rules

- **Company:** `Litec Machinery Sdn. Bhd.` (`Litec Machinery`)
- **Domain:** `https://litecmachinery.com` (configurable via `NEXT_PUBLIC_SITE_URL`)
- **Three Verified Branches (Exact NAP):**
  - **Selangor HQ (Founded 2018):** `No. 17 & 19, Jalan BP 5/8, Bandar Bukit Puchong, 47100 Puchong, Selangor, Malaysia`
  - **Penang Branch (Expanded 2024):** `16, Lorong Teguh 3, Taman Industri Teguh, 14000 Bukit Mertajam, Pulau Pinang, Malaysia`
  - **Johor Branch (Expanded 2026):** `No. 220, Jalan Murni 10, Taman Perindustrian Murni, 81400 Senai, Johor, Malaysia`
- **Verified Contact Routing:**
  - **Office Landline (HQ):** `+603-5885 1502`
  - **Hotline (Printed on Official Brochures):** `1700-81-3077`
  - **Selangor HQ / Overall Enquiries:** `Leong` (`+6017-372 9061`), `Central Region Sales 1` (`+6012-855 8457`), `Central Region Sales 2` (`+6012-915 0265`)
  - **Penang Branch:** `Leong` (`+6017-372 9061`), `Angie` (`+6011-6566 1566`)
  - **Johor Branch:** `Leong` (`+6017-372 9061`) — branch PIC line pending confirmation (never render `*TBA` in public UI)
  - **Verified Emails (Found on Official Facebook & Technical Flyers):** `litec@litecmachinery.com` (HQ), `litecpg@litecmachinery.com` (Penang)
- **Zero-Fabrication Guardrail:**
  - Never invent prices, stock counts, warranty terms, operating hours, client testimonials, or unverified `[Brand 1/2/3]` authorized-partner claims.
  - Keep rental rate discounts strictly accurate to the brief: **Daily**, **Weekly (Save 20%)**, and **Monthly (Save 40%)** — do not invent RM daily figures unless supplied.
  - Keep **Shot Blasters**, **Stone Care chemical bottle shots**, and **Authorized Brand Logos** tracked in `MISSING-INFORMATION-CHECKLIST.md` until Litec confirms or provides files.
- **Brand & DNS Guardrails:**
  - Completely isolated from Antbuildz.ai, Antbuildz.com, TSL, and RYE AI Labs assets.
  - **Critical Email Preservation:** `mail.litecmachinery.com`, `MX`, `SPF`, and Microsoft verification (`MS=ms45729906`) run on the existing hosting server. Never alter MX/email DNS records during deployment.

---

## 2. Visual System & Architecture

- **Palette (65 / 20 / 10 / 4 / 1 ratio aligned to Litec's Navy + Teal identity + high-contrast Gold CTA):**
  - White (`#FFFFFF`, ~65%) primary canvas and studio machinery cards
  - Cool Industrial Silver (`#F4F6F9` surfaces, `#D5DDE7` borders, ~20%) section cadence
  - Deep Industrial Navy (`#0B2545` primary / `#071A33` footer, ~10%) hero/table headers/footer
  - Matte Charcoal (`#111418`, ~4%) headlines and dark-on-gold button text
  - Litec Teal (`#00A896`, ~1.5%) technical accents & High-Contrast Safety Gold (`#E0B422`, ~1.5%) primary WhatsApp CTAs
- **Typography:** `Barlow` display headings + `Inter` body copy (`16px` base, `tabular-nums` on phone numbers).
- **Static Multilingual SEO:** English (`/`), Bahasa Malaysia (`/ms/`), and Chinese (`/zh/`) prerendered with `hreflang`, local Malaysian contractor flooring terminology, and footer language switcher.
- **Antbuildz AI Webstore & Emma Readiness:** `LiveChatWidget` and `siteConfig.webstore` remain disabled/null until Litec's `store.litecmachinery.com` slug and `agentId` are provisioned in `panel.antbuildz.com`.

---

## 3. Verification Gate Before Finishing Any Change

1. `npm run typecheck && npm run lint && npm run build` — zero TypeScript, ESLint, or Next.js build errors.
2. Scan `./out` HTML: 1 `<h1>` per page, meta descriptions `<= 160` chars, valid JSON-LD, valid `og:image`, zero broken internal links, zero `*TBA` or draft leftovers.
3. Verify headless Playwright across `1440px`, `768px`, `390px`: zero horizontal overflow, zero broken images (`naturalWidth > 0`), zero console/page errors.
