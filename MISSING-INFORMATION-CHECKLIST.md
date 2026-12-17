# Litec Machinery Sdn. Bhd. (`litecmachinery.com`) — Launch & Confirmation Checklist

> Items below are either not yet finalized in the brief or require owner/client confirmation after build review. Live pages strictly omit unconfirmed claims (`*TBA` / `[Brand 1]`) until verified.

---

## 1. Hosting, cPanel Login & DNS Cutover
- [x] **Verify cPanel Login Credentials & Cut Over DNS:** Logged into `litecmachinery.com:2083` (`litecmac`), separated `mail.litecmachinery.com` to explicit `A 103.224.93.246` (preserving `MX`, `SPF`, `DKIM`, `MS=ms45729906`), set all 4 GitHub Pages apex `A` records (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) and `CNAME www -> hhkek2-bot.github.io.`, and added `TXT google-site-verification=VGiCMCoRb24rLkV9Q99ifsdkOIlI8uxFiLWZOp-FOLQ`.
- [ ] **GitHub Pages SSL Certificate Approval & Enforce HTTPS:** Apex TTL (`14400s`) was still propagating across upstream Google resolvers; confirm `cert_state: "approved"` and `https_enforced: true` once global DNS cache expires (~2–4 hours), then verify `https://litecmachinery.com/` returns `HTTP/2 200`.
- [ ] **Optional Security Rotation:** Rotate the cPanel password once DNS/SSL verification is complete.

---

## 2. Antbuildz AI Webstore & Live Chat (Pending Setup)
- [ ] Create Litec Machinery's Webstore subscription in `panel.antbuildz.com/admin/usersSubscriptions`.
- [ ] Add `CNAME store -> saas.antbuildz.com` in cPanel DNS and bind `Custom Domain = store.litecmachinery.com` in Antbuildz Admin.
- [ ] Query `https://aidashbackend.antbuildz.com/api/public/ai-context?host=store.litecmachinery.com`, populate `siteConfig.webstore` in `src/data/site.ts` (sets `enabled: true`, `storeUrl`, `aiAgentId`, `aiAgentEmbedUrl`), rebuild, and add `https://litecmachinery.com/` as a Website Crawl source inside `aiconsole.antbuildz.com`.

---

## 3. GA4 & Google Search Console
- [x] **Isolated GA4 Property Created:** Account `Litec Machinery` (`421420289`) -> Property `Litec Machinery (litecmachinery.com)` (`570787609`, `MYR`, `(GMT+08:00) Malaysia Time`, `14 months` retention, Measurement ID `G-Z72VQ93EJG`, Stream `16569586470`).
- [x] **Search Console Verified & Linked to GA4:** `sc-domain:litecmachinery.com` verified via manual DNS `TXT` in cPanel and linked to GA4 Web Stream `16569586470`.
- [ ] **Submit Sitemaps & Verify GA4 Realtime:** Once `https://litecmachinery.com/` SSL certificate approves, submit `https://litecmachinery.com/sitemap.xml` in Search Console, import into Bing Webmaster Tools (`bing.com/webmasters`), and star `whatsapp_click` / `phone_click` / `email_click` as GA4 Key events after 24–48h.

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
