# Litec Machinery Sdn. Bhd. (`litecmachinery.com`) — Launch & Confirmation Checklist

> Items below are either not yet finalized in the brief or require owner/client confirmation after build review. Live pages strictly omit unconfirmed claims (`*TBA` / `[Brand 1]`) until verified.

---

## 1. Hosting, cPanel Login & DNS Cutover
- [ ] **Verify cPanel Login Credentials:** Supplied login (`litemac` on `https://litecmachinery.com:2083/`) returned `invalid_login` during Phase 1 inspection. Request updated cPanel login (or DNS Zone Editor access on `ns1519.securen.net` / `ns1520.securen.net`) to apply DNS records without touching `mail.litecmachinery.com`, `MX`, `SPF`, or `MS=ms45729906`.
- [ ] **GitHub Pages Apex + `www` DNS Setup:** Add all 4 GitHub Pages apex `A` records (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) at `@` and `CNAME www -> hhkek2-bot.github.io.`, then enable **Enforce HTTPS** in GitHub Pages settings.
- [ ] **Optional Security Rotation:** Rotate the cPanel password once DNS cutover is complete.

---

## 2. Antbuildz AI Webstore & Live Chat (Pending Setup)
- [ ] Create Litec Machinery's Webstore subscription in `panel.antbuildz.com/admin/usersSubscriptions`.
- [ ] Add `CNAME store -> saas.antbuildz.com` in cPanel DNS and bind `Custom Domain = store.litecmachinery.com` in Antbuildz Admin.
- [ ] Query `https://aidashbackend.antbuildz.com/api/public/ai-context?host=store.litecmachinery.com`, populate `siteConfig.webstore` in `src/data/site.ts` (sets `enabled: true`, `storeUrl`, `aiAgentId`, `aiAgentEmbedUrl`), rebuild, and add `https://litecmachinery.com/` as a Website Crawl source inside `aiconsole.antbuildz.com`.

---

## 3. GA4 & Google Search Console
- [ ] Create a dedicated GA4 Account (`Litec Machinery`) and Property (`Litec Machinery (litecmachinery.com)`, `MYR`, `(GMT+08:00) Malaysia Time`, `14 months` retention) — never mix into Antbuildz properties.
- [ ] Set `NEXT_PUBLIC_GA_MEASUREMENT_ID` in `.github/workflows/deploy.yml` and push `main`.
- [ ] Verify `sc-domain:litecmachinery.com` in Google Search Console via manual `TXT` record at `@` in cPanel Zone Editor, submit `https://litecmachinery.com/sitemap.xml`, link GSC to GA4, and import into Bing Webmaster Tools.

---

## 4. Client Information Still Needed (`*TBA` & Missing Content from Google Doc)
1. **Authorized Brands & Partner Logos (`[Brand 1], [Brand 2], [Brand 3]`):**
   - Which specific manufacturers have formal **Authorized Partner / Distributor** status, and can Litec send clean transparent/high-res logo files? (Public videos/brochures show `LINAX`, `CFS`, `KARVA`, `MAKINEX`, `VANSE`, `DASHCLEAN`, `KENYE`, `BANUOKE`, `BONDDEX`, and `LITEC`.)
2. **Johor Branch PIC Contact & Phone (`*TBA` in brief):**
   - Confirm dedicated Johor branch mobile/WhatsApp number and contact person name for `No. 220, Jalan Murni 10, Taman Perindustrian Murni, 81400 Senai, Johor` (currently routed to Leong `+6017-372 9061`).
3. **Selangor HQ Salesperson Names:**
   - Doc lists `Salesperson 1 (+6012-855 8457)` and `Salesperson 2 (+6012-915 0265)`. YouTube Shorts & Facebook list `Faliq` (`+6012-855 8457`) and `Haziq` (`+6012-915 0265`). Confirm if individual names should be displayed instead of `Central Region Sales`.
4. **Instagram Handle (`*TBA` in brief):**
   - `instagram.com/litec.machinery` returned unavailable without login; confirm active Instagram URLs for HQ and Penang before adding to footer.
5. **Confirm Public Email & Operating Hours:**
   - Verified `litec@litecmachinery.com` (HQ) and `litecpg@litecmachinery.com` (Penang) from Facebook & scarifier brochures, plus toll-free careline `1700-81-3077`. Confirm if these should remain primary alongside `+603-5885 1502`, and supply exact branch opening hours (Mon–Sat).
6. **Missing Product Photography:**
   - **Shot Blasters** (machine photo — no public shot blaster image found on FB/YT yet).
   - **Diamond Grinding Cutters / Blades / Polishing Pads** (close-up product pack photos).
   - **Concrete Chemicals & Stone Care Bottles/Drums** (densifiers, repair mortars, diamond glaze, deep cleaners, crystallizers, sealers).
   - **Rental Technician Dispatch / Delivery Lorry** photos (clean uncollaged field photos).
7. **SSM Registration Display:**
   - Official brochure `ex_21` & Experian Malaysia show `201501032287 (1157607-X)`, while the brief lists founding milestone `2018`. Confirm whether to display SSM reg no. in the footer.
