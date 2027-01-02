# Changelog

## 2027-01-03: Log in is a blue button on phones too

- Owner: "Make login button Blue" (with a phone screenshot). On phones (720px and below) the top bar's Log in was a white outline button, so the green demo button led (2026-12-23). It is now the same solid brand-blue button with white text and icon as on computers, in light and dark mode. Only the phone override was removed; text, links and tracking are unchanged.
- Files: `styles.css`.

## 2027-01-02: The big hero monitor with ten real software screens

- Owner: "use real screen here of zappos and make monitor big", "ultra sharp", "real image product". The drawn monitor and its drawn POS screen are gone (`Mockups.jsx`, `public/media/products/`, the old `.hero-stage`, `.fcard` and `.monitor*` styles). In their place `HeroScreens.jsx` shows a large curved monitor with the real program in it, one screen per business: Retail, General Store, Clothing, Pharmacy, Restaurant, Mobile, Wholesalers, Branches (the owner console), Hardware, Auto Parts.
- It moves on by itself every 4.5 s; the name above it changes with the screen and the dots jump to one. Not with reduce motion. Only the first screen loads with the page, the others after it.
- The nine feature tiles (`hero.floatCards`) float over and under the monitor. The ZAP receipt is back at the bottom left and prints the bill that is on the screen; not on phones (owner).
- The Internet switch note wraps on computers, so it never runs under the receipt.
- New content: `hero.screens` (img, label, alt, shop, bill, total), `hero.screensLabel`, `footer.photoCredit`.
- Pictures in `public/media/screens/`: `monitor-*.webp` is the empty monitor, the others only the glass, both at 1104 and 2208 wide and the same size, so they lie exactly on each other. Shops, prices and bills are examples. Product photos: Pexels, and Open Food Facts (CC BY-SA) for the grocery packs; the credit line in the home page's footer must stay while those are shown.
- Files: `Hero.jsx`, `HeroScreens.jsx`, `Sections.jsx` (Footer), `App.jsx`, `styles.css`, `landing-content.json`.

## 2027-01-02: Instagram link corrected, TikTok added

- The Instagram account is now `zap_pos.pk`, so the old link (`zappos._.pk`) no longer led to it. Changed in the footer link (`links.social.instagram`) and the structured data (`sameAs` in `index.html`).
- TikTok `@zappos.pk` added next to it: `links.social.tiktok`, a `tiktok` icon (`Icons.jsx`), the footer row (`Sections.jsx`) and `sameAs`. Both links changed in the published content (Supabase) and in `landing-content.json`.

## 2027-01-02: Cloud, the starting price and the trial in the hero text

- Owner's own words, spelling corrected: `hero.description` now ends "with FBR-integrated invoicing and cloud-connected stores. Starting from Rs 2,299/month, with a free 7-day trial." Rs 2,299 is the Dukaan price billed yearly; change the two together. The price line is blue: the words in `hero.descriptionBlue` are painted where they stand in the description (`Hero.jsx`). Changed in the published content (Supabase) and in `landing-content.json`.

## 2027-01-02: The wide Warehouse / Godam card is off the home page

- Owner: "remove this from website" (the card "Your warehouse / godam, counted too" under the hero). Removed from `Shops.jsx`, `App.jsx` and `shops.godam` in `landing-content.json`.
- Kept: the card with each shop's own example on the business pages, the "Warehouse / Godam" card under "Every shop gets", the menu and footer links and the page `/warehouse-godam-software`, so the page keeps its links from the home page.

## 2026-12-31 (SEO, twice-weekly): Download and pharmacy software guide pages

- Pages with the most Pakistan showings (price, verification, Nosh, sales tax, FBR POS ID, Tier-1, POS kya hai, dukan ka hisab) were all tuned in SEO runs from 16 to 28 Dec, so this run took the next two with Pakistan searches, few or no clicks, and no SEO pass yet. Search Console, last 28 days, Pakistan, before the change:
  - `/download`: 27 showings, 0 clicks, position about 4.3, all for "zap pos" (the home page takes the clicks for that search; the old title started "POS Software Download…", so the brand was not first).
  - `/pharmacy-pos-software-guide`: 15 showings, 0 clicks, position about 13.1; "free pharmacy software in pakistan" 5 at 7.4, "pharmacy pos" 4 at 23.2, "pharmacy management system pakistan" 3 at 5.3, "free pharmacy software pakistan" 2 at 7.0.
- `/download`: title "ZAP POS Download for Windows PC: Free Trial Setup" (49 characters), new description, a quick answer (new `shortAnswer`: the file, the PC, account and licence key, trial key on WhatsApp), and its own `related` list (plans, how it works, hardware, setup and support, offline billing, features) instead of the default next pages.
- `/pharmacy-pos-software-guide`: title "Free Pharmacy Software in Pakistan vs Paid: 8 Tests" (51), new description, quick answer opens with the free question, two new questions people search ("Is there free pharmacy software in Pakistan?", "What is a pharmacy management system?"), `related` now has `/free-pos-software-pakistan` and `/plans`; `/free-pos-software-pakistan` links back. Price stated as on the plans (Dukaan Rs 2,299 a month, billed yearly). Pharmacy features checked against the desktop repo (batches, salt search 0051, expired item refused ZP017). No free product named (none checked).
- Not changed: the trial length. The site says a 7-day free trial in places, but the desktop app's message says "The 14-day free trial has ended" (`Zap.Counter.Core/Licence.cs`); the two new texts say "free trial" without a length. Owner to decide which is right.
- Both `updated` 2026-12-31. Sitemap count unchanged (124). File: `src/zappos-web/src/content/landing-content.json`.

## 2026-12-30: Warehouse / Godam as a main feature (not live yet)
- Owner request: show the new Warehouse section of ZAP POS (1.9.224, every plan) early on the home page, on every business page and on the plans. Go live only after 1.9.224 is released.
- New page `/warehouse-godam-software` (`pages.items`), in the sitemap, footer, `/pos-features` (Stock), and first in "related" on every business page and five stock pages. Share image `public/og/warehouse-godam-software.jpg`.
- New `components/Godam.jsx`: one wide card that opens the page. Home: first thing under the hero (`shops.godam`). 18 business pages: that shop's own example (`pages.items[].godam`). Shared words in `pages.godam`. Clicks are tracked as `warehouse`.
- Home: Warehouse / Godam is also first in "Every shop gets" (`shops.features`, seven now) and in the first row of "See it working" (`inside.cards`, nine now).
- Plans: a Warehouse / Godam line on all three cards and in the compare table; "Core warehouse management" (Enterprise only) became "One main warehouse for all stores". `/plans` and `/pos-for-retail-chains-pakistan` text follows. The live site reads plans from Supabase, so `pricing.plans` and `pricing.compare` must be published too.
- Files: `Godam.jsx`, `Shops.jsx`, `FeatureCards.jsx`, `PageFeatures.jsx` (`Pic` exported), `InfoPage.jsx`, `Icons.jsx` (`warehouse`), `App.jsx`, `Analytics.jsx`, `admin/sections.js`, `styles.css`, `landing-content.json`.

## 2026-12-28: Cloud switch per shop (Admin → Plans → Cloud) — not live yet
- Owner request: switch one client's cloud off so Supabase refuses that shop, delete what it uploaded, keep the client, their login and kind of business.
- `supabase/schema.sql` §33: `leads.business_type` (13 kinds, required before switching off), `leads.cloud_off`, `leads.cloud_off_at`; trigger `zap_cloud.refuse_when_cloud_off()` on `records`, `backups`, `commands`, `transfers` (insert/update) and `branches` (insert) refuses with errcode 42501; `admin_cloud_switch(lead, off)` and `admin_cloud_purge(lead)` (admin only). Licence checks and billing are untouched. Tested in a rolled-back transaction on the live project (block, purge counts, org/branch/lead kept, switch back on, anon refused).
- New edge function `supabase/functions/cloud-switch/` (checks admin, switches, deletes the backup files from `branch-backups`, then purges rows; if file deletion fails nothing is purged and it can be run again).
- `admin/PlanCodes.jsx`: "Cloud" button per key and a `CloudSheet` (kind of business, switch off/on with a sure-step); `ConfirmButton` accepts `disabled`.
- Not applied to the live database, not deployed, not pushed: waiting for the owner's yes.

## 2026-12-28: "How the cloud helps your business" on the cloud pages
- New section on `/pos-cloud-sync` and `/owner-web-portal`: six cards that open on tap (what the cloud gives a shop owner), then the real Brand and Enterprise plan receipts (the plans that include the cloud dashboard). Text is the page's `cloudHelp` key in `landing-content.json`; the plan lines come from `pricing`.
- Files: `components/CloudHelp.jsx` (new), `components/InfoPage.jsx`, `components/Pricing.jsx` (`ReceiptPlan` is now exported), `styles.css` ("Cloud help section" block), `content/landing-content.json`.
- Pushed on the owner's yes.

## 2026-12-28 (SEO, twice-weekly): FBR POS ID and POS kya hai pages

- Almost every page with Google showings was changed in the last 3 weeks (23 and 25 Dec passes), so this run took the two with Pakistan searches at positions 3 to 7, no clicks, and whose quick answers had not been tuned in an SEO run. They also split one search: "pos number kya hota hai" showed both pages (2.8 and 4.8). Search Console, last 28 days, Pakistan, before the change:
  - `/fbr-pos-id-registration`: 24 showings, 0 clicks, position about 4.9; "pos registration" 7 at 5.9, "pos number kya hota hai" 5 at 2.8, "pos id" 4 at 4.2, "what is pos id" 3 at 4.3.
  - `/pos-software-kya-hai`: 27 showings, 0 clicks, position about 7.0; "pos kya hota hai" 5 at 5.2, "pos number kya hota hai" 5 at 4.8, "pos kise kahate hain", "pos kya hai", "pos machine kya hoti hai", "pos payment kya hota hai", "pos sale visa meaning in urdu".
- `/fbr-pos-id-registration` is now the answer for "pos number" and "pos registration": title "FBR POS Registration: POS Number Kya Hai? How to Get It" (55 characters), new description, quick answer opens with what a POS number is, then the steps. New question "What is a POS ID in FBR?".
- `/pos-software-kya-hai`: title "POS Kya Hota Hai? POS Ka Matlab, Machine aur Software" (53), new description, quick answer names the card machine and the software in the first two sentences. The "POS number" answer is shorter and links to `/fbr-pos-id-registration` (one page per search). New question "POS payment ya POS sale ka kya matlab hai?"; the machine question now reads "POS machine kya hoti hai…".
- Facts checked 28 Dec: FBR's POS booklet (download1.fbr.gov.pk, rules 150R, 150XC, 150XE) and Splendid Accounts' FBR integration page (e.fbr.gov.pk → Registration → POS Client Registration, POS registration numbers). The "Have these ready" field list was not re-confirmed (FBR's S.R.O. pages are scans); left as it was.
- Both `updated` 2026-12-28. Sitemap count unchanged (123). File: `src/zappos-web/src/content/landing-content.json`.

## 2026-12-27: WhatsApp codes can be looked up

- The `ZP-XXXXX` code at the end of a WhatsApp message was random and saved nowhere. The click is now saved with the code and the button's place, and Admin → Analytics has "Find a WhatsApp code". Privacy page says so. New columns `events.ref`, `events.spot` (run `schema.sql`). `whatsapp.js`, `track.js`, `App.jsx`, `AccountApp.jsx`, `Analytics.jsx`, `admin.css`, `landing-content.json`.

## 2026-12-27: Home page demo buttons now say "Start your free trial"

- The button under the video, the bar at the bottom on phones and the WhatsApp badge under the hero now say "Start your free trial", like the hero and closing buttons. The same words are now on the button on every other page, the footer link, the city pages and the sign-in page link. The Brand plan card keeps "Start with a live demo" (owner). They still open WhatsApp. `landing-content.json`, `InfoPage.jsx`, `admin/sections.js`.

## 2026-12-27: Simpler words on the mobile and restaurant pages
- The money cards on the two mobile pages and the restaurant page now use everyday words.
- Files: `src/content/landing-content.json`.

## 2026-12-27: Money sections on the toys page
- `/toy-shop-pos` says in plain words what the owner gets.
- Files: `src/content/landing-content.json`.

## 2026-12-27: Money sections on the fast food page
- `/fast-food-pos` says in plain words what the owner gets.
- Files: `src/content/landing-content.json`.

## 2026-12-27: Money sections on the stationery page
- `/stationery-bookshop-pos` says in plain words what the owner gets.
- Files: `src/content/landing-content.json`.

## 2026-12-27: Money sections on the auto parts page
- `/auto-parts-shop-pos` says in plain words what the owner gets.
- Files: `src/content/landing-content.json`.

## 2026-12-27: Money sections on the hardware page
- `/hardware-store-pos` says in plain words what the owner gets.
- Files: `src/content/landing-content.json`.

## 2026-12-27: Money sections on the cosmetics page
- `/cosmetics-store-pos` says in plain words what the owner gets: expiry, shades, suppliers, discounts, cash, profit.
- Files: `src/content/landing-content.json`.

## 2026-12-27: Money sections on the bakery page
- `/bakery-pos` says in plain words what the owner gets: waste, item cost, suppliers, cash, profit, udhaar.
- Files: `src/content/landing-content.json`.

## 2026-12-27: Money sections on the supermarket page
- `/supermarket-pos` says in plain words what the owner gets: stock, suppliers, cash drawers, profit, prices, udhaar.
- Files: `src/content/landing-content.json`.

## 2026-12-27: Money sections on the shoe page
- `/shoe-store-pos` says in plain words what the owner gets: stock by size, suppliers, returns and udhaar, profit, cash, discounts.
- Files: `src/content/landing-content.json`.

## 2026-12-27: Money sections on the clothing page
- `/clothing-store-pos` says in plain words what the owner gets: stock by size, suppliers, returns and udhaar, profit, cash, discounts.
- Files: `src/content/landing-content.json`.

## 2026-12-27: Money sections on the kiryana page
- `/kiryana-store-pos` says in plain words what the owner gets: udhaar, suppliers, loose items, profit, cash, stock.
- Files: `src/content/landing-content.json`.

## 2026-12-27: Money sections on the pharmacy page
- `/pharmacy-pos` says what the owner gets: expiry losses, distributor dues, udhaar, profit, cash and staff.
- Files: `src/content/landing-content.json`.

## 2026-12-27: Money sections on the restaurant page
- `/restaurant-pos` now says what the owner gets: dish cost, drawer count, cancelled orders and waste, suppliers, profit, riders.
- Files: `src/content/landing-content.json`.

## 2026-12-27: Money sections on the mobile accessories page
- `/mobile-accessories-shop-pos` now answers the money questions too (dealers, udhaar, profit, staff, stock, used phones).
- Files: `src/content/landing-content.json`.

## 2026-12-27: Home page mobile shop spots talk about money
- The "Mobile & accessory shop" tile now reads "Old phones, udhaar and IMEI" (still opens the accessories page); the "Mobile shop POS" card shows what one used phone cost, sold for and earned.
- Files: `src/content/landing-content.json`.

## 2026-12-27: Mobile shop page is about the shop's money
- The owner found /mobile-shop-imei-pos too thin: only IMEI and warranty. The headline is now about money, followed by six topics (old phones, new stock, udhaar, profit and expenses, staff and partners, stuck stock), then IMEI, warranty and internet off. Four money questions added to the FAQ. The problem list, feature photo block, story and article are gone from this page.
- New page block `topics` (`InfoPage.jsx`, `.ip-topic*`). Files: `landing-content.json`, `InfoPage.jsx`, `styles.css`, `admin/sections.js`.
- Known software limit, said on the page: cash paid from a party's account does not reduce the drawer count; "Pay out" is also needed.

## 2026-12-27: "See it working" section on the home page
- Eight cards named after what people search for (billing, inventory, restaurant, pharmacy, mobile shop, sale purchase, dukan hisab, FBR), each with a sample screen and a link to its page. It sits between the shop types and the day timeline. Three cards a row on computers, two on tablets and phones.
- The screens are drawn from text in the new `inside` content key (file only until published from the admin). Figures are examples and the section says so.
- Files: `Inside.jsx`, `App.jsx`, `landing-content.json`, `styles.css`, `admin/sections.js`, `admin/Analytics.jsx`, `ARCHITECTURE.md`.

## 2026-12-27: Guide links on the home page
- The FAQ section has four links under the WhatsApp button (price, comparison, FBR guide, retail page). Before, the home page linked to these only from the footer.
- New fields `faq.guidesTitle` and `faq.guides`. Files: `landing-content.json`, `Faq.jsx`, `styles.css`, `admin/sections.js`.

## 2026-12-26: dark mode is charcoal grey

- Owner picked charcoal grey instead of navy after seeing the whole site in it. Changed the dark theme tokens for backgrounds, cards, lines, bezels and night sections; light mode is unchanged. The tokens are shared, so dark mode in the admin, account and invoice pages is charcoal too.
- Files: `styles.css`, `CLAUDE.md` (rules 2b and 3).

## 2026-12-26: new words on the two main hero buttons

- Owner's wording: "Download for Windows" is now "Download ZAP POS on Windows", and the green "Book a free demo" is now "Start your free trial" (it still opens WhatsApp). Changed in the hero and in the closing section of the home page.
- Hero buttons have 18px side padding so the longer labels stay side by side on a computer.
- Files: `landing-content.json`, `styles.css`.

## 2026-12-25: second round of our own words, on 27 inner pages

- Approved by the owner line by line. Sentences on 27 pages that describe the plans and offline billing are reworded to match the new plan cards.
- The setup and support page now says every plan gets help on WhatsApp, as the Dukaan card does (it said Brand and Enterprise only). The retail page says cashier logins come with the Brand plan.
- File: `landing-content.json` (`pages`, `updated` 2026-12-25).

## 2026-12-25: plan cards, buttons and page endings in our own words

- Approved by the owner after seeing old and new side by side. Prices and the receipt design are the same; the words change.
- **Plan cards:** new lines for Dukaan, Brand and Enterprise, worked out line by line with the owner. The `compare` table uses the same words. The cards say "store", not "branch" (`unit: "store"` → "/store/month"). The head reads "DUKAAN PLAN" (was "PLAN · DUKAAN").
- **Plan buttons:** WhatsApp logo before the words, because they open WhatsApp; the arrow is gone.
- **Order:** Dukaan, Brand, Enterprise on every screen (phones and tablets showed Brand first).
- **Above the cards:** "Price list", "How many counters do you have?", "up to 8% off if you pay yearly".
- **WhatsApp messages (`demoWhatsApp`):** they start with "Salam!"; the plan buttons name the plan; the FAQ and corner buttons ask "Will ZAP POS work for my shop?".
- **Counter demo:** "Main PC" (was "Master PC"), new description and points. **Closing section:** new description. Small lines above the app and WhatsApp buttons reworded.
- **60 inner pages** (`updated` 2026-12-25): new headings, closing lines and facts, mostly on the comparison and guide pages.
- Published content in Supabase updated first, for `pricing`, `demoWhatsApp`, `counters` and `finalCta`. JSON-LD offer name is now "Dukaan".
- Files: `landing-content.json`, `components/Pricing.jsx`, `components/Counters.jsx`, `styles.css` (the phone rule that moved Brand to the top is gone), `index.html`.

## 2026-12-25: new homepage description for Google

- Approved by the owner, to go with the new title: "ZAP POS runs billing, stock, barcode and branches for shops, restaurants and pharmacies. Works without internet, prints FBR receipts. Free trial." No price in it (was "... From Rs 2,299/month billed yearly, free trial."). The structured data still carries the real prices. File: `src/zappos-web/index.html` (description, og and twitter descriptions).

## 2026-12-25: new homepage title for Google

- Chosen by the owner: "Best POS Software in Pakistan: Retail, Restaurant & Pharmacy" (was "POS Software in Pakistan: Offline, Rs 2,499/mo | ZAP POS", live since 22 Dec). The price leaves the title; it stays in the structured data. Compare homepage clicks in Search Console from this date. File: `src/zappos-web/index.html` (title, og and twitter titles).

## 2026-12-24: phone, city, LinkedIn and Facebook on the About page

- Owner request: the About page opens with "Talk to us": the phone number (tap to call), Lahore, and links to the LinkedIn and Facebook pages. The number and links come from the published `brand` and `links.social`, so changing them in the admin changes them here too. Files: `components/BuyGuide.jsx` (section kind `contact`), `InfoPage.jsx`, `styles.css` (`.bg-contact`), `landing-content.json` (`about`).

## 2026-12-24: chat button in the site's own blue

- Owner report: the chat's blue didn't match the site. It used the darker button blue; it now uses `--brand-500`, the same as the moving banner, in light (`#0b84f0`) and dark mode (`#2b95ff`). The visitor's messages use a slightly deeper shade so their white text stays readable.
- `src/zappos-web/index.html`: the chat script line has `data-color` and the new `data-color-dark`. Keep them equal to `--brand-500` in `styles.css`, and `data-color` equal to the bot's colour in Agentio.

## 2026-12-24: chat window opens with its text already in place

- Owner report: the chat window stayed blank for a few seconds after a click, because it waited for the server. It now draws its name, greeting, questions and input box at once.
- `src/zappos-web/index.html`: the chat script line has `data-name` and `data-welcome` (the greeting shown before the server answers). Keep them equal to the bot's name and welcome message in Agentio. The rest of the change is in Agentio's `widget.js` and `widget.html`.

## 2026-12-24: chat assistant restyled to match the site

- Owner request. The robot on the button blinks and looks around (still when reduced motion is on). The chat window now uses the site's fonts (Inter, Bricolage Grotesque), follows the light/dark switch, has no grey text, opens with four starter questions, shows WhatsApp and "See plans" buttons under answers about plans, and fills the screen on phones. The look itself lives in Agentio's `widget.js` and `widget.html`.
- `src/zappos-web/index.html`: the script line has `data-font`, `data-heading-font` and `data-questions` (starter questions, separated by `|`).
- `src/styles.css` ("Chat assistant"): the `!important` rules are gone; the place is set with `--agentio-right`, `--agentio-bottom` and `--agentio-z`.

## 2026-12-24: chat assistant on the public pages

- The Agentio chat assistant (the owner's own tool, bot "ZAP POS") is on the home page, the inner pages and the 404 page. It answers from this site's pages and offers WhatsApp when it can't. Not on `/admin`, `/account`, `/invoice` or `/unsubscribe`.
- One script line in `src/zappos-web/index.html`; the `data-bot` key is public and works only on zappos.pk. Its look is set in `src/styles.css` ("Chat assistant"): above the WhatsApp button on computers, above the phone bar on phones.
- Privacy page: what the assistant keeps, and that Google Gemini handles the text. File: `src/content/landing-content.json`.
- To remove it: delete the script line and the "Chat assistant" CSS.

## 2026-12-24 (SEO, twice-weekly): Tier-1 retailer and dukan ka hisab pages

- Every page with Google showings was rebuilt or retitled after 3 Dec (23 Dec layout pass), so this run took the two whose titles and answers were last tuned when they launched (4 Dec) and that have Pakistan searches at positions 2 to 11. Search Console, last 28 days, Pakistan, before the change:
  - `/tier-1-retailer-fbr`: about 14 showings, 1 click; "tier 1 retailer definition" 7 showings, position 9.9; also "tier 1", "tier 1 retailers", "teir 1", "urdu".
  - `/dukan-ka-hisab-kaise-rakhein`: about 13 showings, 0 clicks; "dukaan ka kharcha" position 3.3, "dukan hisab app" 2, "dukan ka hisab kaise likhe" 3, "roj ka hisab kaise rakhe" 3.
- `/tier-1-retailer-fbr`: title "Tier 1 Retailer Definition FBR: 5 Tests, Who Must Join" (the searched words first, 54 characters), new description and quick answer that opens with the definition. Fixed against the Finance Act 2026 text (Riaz Ahmad & Company's summary, read 24 Dec): the fourth test is a wholesaler-cum-retailer with turnover over Rs 200 million (it said "import and sell in bulk"); the turnover test counts the last 12 months; the Act came into force on 1 July 2026, FBR can now leave people out by Gazette notification, and sub-clauses (f) and (g) were removed. Removed the line "Circular 1 of 2026 says the turnover test applies from Tax Year 2027" (no source found). No penalty amounts added (sources disagree). The "Connect your POS" step now links to `/fbr-invoicing`. Eight pages already link back.
- `/dukan-ka-hisab-kaise-rakhein`: title "Dukan Ka Hisab Kaise Rakhein? Roz Ka Hisab aur Kharcha", new description and quick answer, two new questions people search ("Roz ka hisab kaise likhein?", "Dukaan ka kharcha kaise likhein?"), the expense line links to `/expense-tracking-software`. Fixed: the app answer now says the owner phone app is in the Brand plan.
- Both `updated` 2026-12-24. Sitemap count unchanged (123). File: `src/zappos-web/src/content/landing-content.json`.

## 2026-12-24: house icon on the Home menu item

- Owner request: the first top-menu item "Home" now shows a house icon in its tile instead of the ZAP bolt (the bolt still marks the brand logo beside it). Top menu and mobile menu. File: `components/Sections.jsx` (`Navbar`), icon `home` already in `Icons.jsx`.

## 2026-12-24: security review — remove anon write grants (least privilege)

- Ran a full read-only security review of the live site and Supabase (owner asked to "break it every way"). No breach was possible: every sensitive table refuses anon reads, the `zap_cloud` schema is not exposed through the API, admin/owner/branch functions all enforce auth/key/token inside, the public JS bundle leaks no secret, and tenant isolation (`zap_cloud.my_api_org`) is correct.
- Fixed: `admins`, `blocked_counters` and `site_content` still carried the Supabase default write grants (INSERT/UPDATE/DELETE/TRUNCATE) for `anon`. RLS already blocked every write, so nothing was exploitable, but the grants shouldn't exist. Revoked them (anon keeps SELECT on `site_content` for the public landing page). Applied live as migration `revoke_anon_writes_least_privilege` and added to `supabase/schema.sql` so re-running it keeps the fix.
- Still open for the owner's decision (not yet changed): `licence_lookup` returns more customer PII than setup needs (name/phone/email/city); Supabase "leaked password protection" is off; `zap_cloud.backup_paths` has no pinned search_path; public landing pages have no X-Frame-Options/frame-ancestors.

## 2026-12-24: a soft curve behind the hero scene

- Owner's choice from three rounds of previews (he turned down dots, lines, a panel, shop photos and a map): a wide curve in the page's second colour behind the monitor, with two thin lines following it. No glow. Not on phones and tablets (one column), where it cut behind the text and looked odd to him. With the Internet switch off it fades so the warm light shows.
- Wide screens (1540px and up): the right-hand feature tiles moved out, so the "3 branches synced" label no longer overlaps "Multi-branch".
- Files: `components/Hero.jsx` (`HeroCurve`), `styles.css` (`.hero-curve`).

## 2026-12-24: screen frames stand out in dark mode

- Owner request: device frames melted into the dark background. His choice from four previews: the hero monitor is black with a thin silver edge on a silver stand; the video, the "Why shops pick" laptop and the login picture's monitor match it. The phones and the FAQ chat keep their dark frame (he tried light grey and preferred the original). Light mode is unchanged. Files: `styles.css` (dark block), `admin/admin.css`.

## 2026-12-24: one loading screen for the account and admin pages

- Owner request: the plain box ("Something went wrong", "…", "Loading…") is replaced by a branded screen he approved in a preview: the ZAP logo struck by a slow yellow bolt over a thin moving line. It also covers the form while a login or sign-up is on its way.
- No connection: "Can't connect right now", Try again, WhatsApp (account only), and it tries again by itself every 10 seconds.
- Admin: when the "is this an admin" check can't reach the server, the no-connection screen shows instead of the "not an admin" message.
- Files: new `components/LoadScreen.jsx` (`LoadScreen`, `Offline`, `ZapMark` moved here), `account/AccountApp.jsx`, `account/SignInFlow.jsx` (`Loading` removed), `admin/AdminApp.jsx`, `admin/admin.css` ("Loading screen" block), `landing-content.json` (`account.offline*`, `retry*`).

## 2026-12-24: two background colours, no blue glow

- Owner request, his choice from five previews: every page now takes turns between white (`--bg`) and light stone (`--bg-soft`, `#f3f3f1`) with a thin line where they meet; dark mode takes the same turns in two navies.
- The home page starts with stone at "Tell us what you sell"; the sections below take turns from there.
- No blue light behind anything (owner request): removed the light blue panel behind the plans, the glow and the drifting glowing dots behind the hero monitor (`HeroWaves.jsx` deleted), the blue shadows under the Brand receipt, the blue strip and the blue buttons, the glow in the dark ending, the light that followed the cursor on cards, the blue and violet glow on dark pages, and the blurred blue lights on the login, account and admin pages; the counter in the login picture is stone. The offline switch's warm light and the yellow lightning stay.
- Files: `src/zappos-web/src/styles.css` (tokens, and the "Two background colours" block at the end), `src/admin/admin.css`, `App.jsx`, `Hero.jsx`, `Counters.jsx`, `InfoPage.jsx`. The tokens are shared with the admin panel and account page, so their light grey-blue is stone too.

## 2026-12-23: new page, restaurant recipe costing
- `/restaurant-recipe-costing` (owner asked): one karahi worked out in rupees, how to cost and price a dish, where food goes missing, how it works in ZAP POS 1.9.206, and which POS systems list recipes. Linked from the footer, `/pos-guides`, the restaurant, kitchen ticket, restaurant comparison and all features pages. Prices are marked as examples. Own wording and example, not a competitor's.

## 2026-12-23: recipe costing and waiter phones are on the site
- ZAP POS 1.9.206 is released to all shops and the owner tested it, so the two held rows are on the 14 comparison pages, and the features are on the restaurant, kitchen ticket, table map, all features and facts pages. Recipe costing is in every plan; waiter phones need Brand and the main PC on.
- Corrected answers that were out of date: Corn POS page ("no tablet ordering") and the restaurant comparison ("for recipes and tablet ordering, look at...").

## 2026-12-23: three headings now say the words people search
- `/offline-billing`, `/multi-branch-pos` and `/billing-software-pakistan` had headings without their keyword. Owner approved the new ones. Competitors hold page 1 for these searches (checked on Google Pakistan the same day). No new pages for keywords that already have one.

## 2026-12-23: sitemap shows today's date for every page changed today
- Owner wants all changed pages indexed. 60-odd pages rewritten today, or given the plans, still had an old date or none, so Google could not see the change. `updated` is set on them, and `prerender.mjs` writes `lastmod` from `updated` even when a page has no `published`. Plans, privacy and terms did not change, so their dates did not either.

## 2026-12-23: every remaining page explained in clear sections, with the plans
- Owner: "you have not updated each page". The last 23 text pages (FBR guides, tax calculator, how-to guides, Roman Urdu guides, offline and free POS, our story, customers, facts, how we write) were walls of paragraphs. They are now quick answer, tables, numbered steps, cards, plans, questions. Rules, figures, sources and the customers' quotes are unchanged.
- The plans are on every page except privacy and terms, comparison pages included. Their long text is behind "More details".
- "Short answer" is a plain box, not tilted paper. The "Run a shop?" box (`pages.shopCta`) is removed. Two-column tables stay tables on phones, so pages are shorter.
- Files: `BuyGuide.jsx`, `InfoPage.jsx`, `styles.css`, `landing-content.json`, `admin/sections.js`, `prerender.mjs`.

## 2026-12-23: feature pages explain in a clear order, and every page shows the plans
- Owner: our pages did not explain properly and had no plans. Feature pages now go: problem, how it works, one worked example, more details (closed until pressed), Urdu, plans, questions. Before, long text came first.
- The sticky notes ("what goes wrong") are gone from all 48 pages that had them (owner request): the problems are a plain list with red crosses and the answer in a green box beside it (`.pb*`).
- New `components/Explain.jsx`: `Story` (`page.story`, on 34 feature pages) and `More`. The plans are the full receipts from the Plans page (`Pricing.jsx`, owner request). `page.inPlan` (`all` or `brand`) says which plan a feature needs; it is left out where the plan table does not say.
- The plans show on every page that explains or sells something, except comparison pages (they have both prices) and `pages.noPlans`. Business guides use it in place of a price paragraph.
- The "Run a shop?" box shows on text pages only. Example names and sums are made up; the behaviour is what each feature page already states.
- Files: `Explain.jsx`, `InfoPage.jsx`, `BuyGuide.jsx`, `Pricing.jsx`, `styles.css` (`.ex*`, `.pb*`), `landing-content.json`.

## 2026-12-23: city pages redesigned
- Owner: the Lahore page was a wall of text next to a competitor's. All 18 city pages use the new `components/CityPage.jsx` (`page.city`, shared words in `pages.city`, `.ct*`): shop photo with an example bill, four facts, the city's own markets as photo cards, FBR or the province's tax office, the plans, setup in three steps, questions, other cities. Heading and Google title are "Best POS software in <city>".
- The old wording said ZAP POS "is used" in named markets; the new page only says who it is for. Market names are places, not customers.
- Files: `CityPage.jsx`, `InfoPage.jsx`, `styles.css`, `landing-content.json`.

## 2026-12-23: guides rebuilt in the same style as the "13 best POS" page
- Owner: the guide pages and the Guides list were not bringing clicks. Names now use the words people search.
- Rebuilt as long guides: `/pos-software-price-pakistan` (price list), `/clothing-store-pos-guide`, `/pharmacy-pos-software-guide`, `/how-to-manage-multiple-shop-branches`. New: `/restaurant-pos-comparison-pakistan`, `/shoe-sizes-to-order`, `/kiryana-billing-software-pakistan`. `/pos-guides` is cards in six groups. The footer's Guides list has the new names; "ZAP POS facts" moved to Help.
- `BuyGuide.jsx` draws `guide.sections[]` by `kind`, so a guide needs no new code. Competitor facts are the ones on the comparison pages; example sums are marked as examples.
- Owner: the first draft was too close to a competitor's guides. Openings, headings, examples, names and addresses were rewritten to be our own, on the "13 best POS" page as well. Rule: a competitor's page may show what people search for; never reuse its wording, headings or examples.
- Owner approved the names in the Guides list ("6 best restaurant POS in Pakistan", "POS software prices in Pakistan: 11 compared"...). A number in a name must equal the systems in that page's table.
- Fixed: on phones the top bar covered the title of a long guide (also on the "13 best POS" page).
- Files: `BuyGuide.jsx`, `styles.css` (`.bg*`), `landing-content.json`.

## 2026-12-23: "13 best POS software in Pakistan" page rebuilt as a long guide
- Owner: guides should look like a real buying guide and use the words people search ("13 best POS in Pakistan comparison").
- `/best-pos-software-pakistan` keeps its address. New layout `components/BuyGuide.jsx` (`page.guide`, `.bg*`): quick answer, comparison table (cards on phones), best POS for each business, each system in brief, 8 checks, where ZAP POS fits and does not, prices, questions, cities; contents and a WhatsApp card at the side on wide screens.
- The 13 are the systems whose pages or listings mention FBR. Loyverse, Square, Shopify POS and CISePOS are named below them with links. ZAP POS is marked as our product; the others are alphabetical, not ranked.

## 2026-12-23: comparison pages, second version
- The 14 "vs" pages: the table has core features first (`compare.rows`, same order on every page), then "Where ZAP POS does more" (`compare.extra`). Each row is `{f, d, as, bs, bv}`: feature, plain explanation, ZAP POS, the other company, yes/no. "Show the details" opens the full sentences (`compare.facts`). The box at the end says why ZAP POS is better (`compare.why`) with a WhatsApp button; the old "pick" cards are gone.
- Every answer was looked up. "Not listed" means nothing was found, not that it can't be done. Fixes two answers that are wrong on the live site: Oscar has an API, CISePOS lists offline billing.
- Major features come first on every page (tax, offline, branches, kitchen); price, trial and help last.
- Held back: rows "Recipe costing" and "Waiter orders from a phone". Add them only once ZAP POS 1.9.206 is released to customers.
- Files: `Compare.jsx`, `InfoPage.jsx`, `styles.css` (`.cx*`), `admin/sections.js`, `landing-content.json`.

## 2026-12-23: Comparison pages you can read in seconds
- Owner request (Mint's comparison page was easier to read than ours). New `components/Compare.jsx`: two price cards, then one short answer per feature with a green tick or red cross, main rows in the same order on all 14 "ZAP POS vs X" pages, then "Pick ZAP POS if... / Pick X if...". The full sentences stay in the page behind "Show the details". `/best-pos-software-pakistan` and `/offline-pos-options-pakistan` use the same table with their own text. Old `.ip-compare` styles removed.
- Owner rule: no "ask them" or question marks; a feature we cannot find says "No, not listed". Every open point was searched on 23 Dec first, and many were a yes (Hulm, CloudPOS and Foodnerd API; Corn POS, Foodnerd and Shopify offline; Candela and Corn FBR; Oscar and Moneypex shared menus), so tables, answers and `/best-pos-software-pakistan` were corrected.
- Corrected: several pages said every plan has unlimited counters; that is Brand only, Dukaan is one counter. `InfoPage.jsx`, `styles.css`, `landing-content.json`, `admin/sections.js`.

## 2026-12-23: Log in is the highlighted button in the top menu
- Owner request: on laptops "Log in" is the blue button and "Download" is a plain link. One Log in button serves every screen size (the separate phone one is gone); on phones it stays an outline so the green demo button leads. Very narrow phones (under 360px) no longer push the menu button past the bar. `Sections.jsx`, `styles.css`.

## 2026-12-23: The last blue WhatsApp buttons are green
- Owner found "WhatsApp us" (the box on 89 guide pages) still blue; "Book a free demo" under the videos (20 pages) was too. Both use `.cta-demo` now, checked on all 119 pages. `InfoPage.jsx`, `DemoVideo.jsx`.

## 2026-12-23: WhatsApp's own green, and the corner button stays a circle
- Owner request: the green buttons use WhatsApp's colour (`#25d366`, bold white words) instead of the darker green. The corner WhatsApp button no longer opens up by itself on laptops: it is a circle on every page and shows its words on mouse hover only, as before. `styles.css`, `WhatsAppFloat.jsx`, `lib/useBetween.js`.

## 2026-12-23: Laptop layout made for clicks
- Owner request. The WhatsApp demo button is solid green on every screen size (`.cta-demo`; also the plan buttons, `.rp-cta`): green = WhatsApp, blue = download. On the home page Download stays first on laptops.
- Extra pages: smaller headline and top space, so the demo button is on the first screen of a normal laptop (1366 x 650); it was below it on 61 of 118 pages, now on 1 (/supermarket-pos).
- The corner WhatsApp button shows its words between the first screen and the closing section, and is round elsewhere so it covers nothing in the hero. `lib/useBetween.js` is shared with `PhoneBar`. `Hero.jsx`, `InfoPage.jsx`, `Sections.jsx`, `WhatsAppFloat.jsx`, `styles.css`.

## 2026-12-23: Phone layout made for clicks
- Owner request. In 30 days 283 phone visitors came, 15 tapped a button and nobody tapped "Download for Windows", the main button there. On phones (720px and below) the WhatsApp demo is now the main button (green, `.cta-demo`) in the hero, on every extra page and in the closing section; the Windows download is second; plan buttons are green; "Log in" is an outline; buttons that open the same WhatsApp chat twice on one screen are hidden.
- New `components/PhoneBar.jsx`: "Free demo on WhatsApp" and "Call" along the bottom while scrolling, hidden while the first screen's buttons or the closing section are in view. It replaces the round WhatsApp button on phones. Text: `phoneBar` key (Admin -> Links). Taps count as `demo` and `call`.
- `telHref` moved to `lib/phone.js`. `Hero.jsx`, `InfoPage.jsx`, `Sections.jsx`, `App.jsx`, `styles.css`, `landing-content.json`, `admin/sections.js`. Laptop view unchanged.

## 2026-12-23: New designs for the features part of 54 pages, no sideways swiping on phones
- Owner request: the plain icon cards are gone from every extra page. New `components/PageFeatures.jsx` with four looks (`featuresLook`): black cards with a small software picture (27 pages), steps down a line (12), a shop photo with a list (14) and a map (/how-it-works). The small pictures are text in `features[].pic`, so the admin can change them; `pages.sampleNote` says the figures are samples (off on the price page with `featuresNote: false`).
- Owner rule: on phones nothing swipes sideways; everything flows straight down. Long lists show 4 cards or 6 rows, then "Show all". The home page reviews are one column on phones; the sliding row, its dots and timer were removed (`Reviews.jsx`).
- Removed the old `.ip-card`, `.ip-soon`, `.ip-ic`, `.rv-dots` styles and `pages.soonLabel`. `InfoPage.jsx`, `FeatureCards.jsx` (exports `QR`), `styles.css`, `landing-content.json`, `admin/sections.js`.

## 2026-12-23: No grey text in the admin panel, owner app and invoice pages
- Owner request. `--text`, `--lead` and `--muted` are now near-black (light) and white (dark) for every page, so `:root.site` and `class="site"` on `index.html` are gone. Fixed greys in `admin.css` (chips, ranks, table heads, "or" line) and on the invoice document (`invoice.css`) follow; faded text (`opacity`) in chips, cards and replaced/cancelled rows is full strength, those rows have a soft background instead.
- New token `--hint` (blue) for example words inside empty boxes (`::placeholder`).
- Checked with made-up data: 114 views (every admin and owner screen, laptop and phone, both modes). `styles.css`, `admin/admin.css`, `invoice/invoice.css`, `index.html`.

## 2026-12-23: No grey text on the public website
- Owner request: "not a single grey text should be left", in day and night mode. `index.html` now has `class="site"`, and `:root.site` sets `--text`, `--lead` and `--muted` to near-black in light mode and white in dark mode, so every section and all extra pages follow. The admin, account and invoice pages keep their softer greys.
- Fixed greys on black cards, paper slips, the counters panel, small app pictures and the footer were changed the same way. The review cards, the chat phone (deeper blue top bar, bigger times, white question buttons) and the time bar under "A day at your counter" are brighter.
- The top menu no longer runs past its edge on screens 1101-1179px wide. New text on the public site: never use a grey; use the tokens. `styles.css`, `index.html`.

## 2026-12-23: Top menu words are clearer
- Owner request: the menu links and "Log in" are pure white in dark mode (`--ink` in light mode), 15px and semi-bold; the open section is bold. `styles.css`.

## 2026-12-23: Clearer text in the hero picture
- Owner request: the grey words on the monitor, receipt, paper slips, "3 branches synced" chip and floating feature tiles are brighter in dark mode and darker in light mode (`--muted` and `--text` set on `.hero-stage` only; paper stays white with darker print). Layout, sizes and animation unchanged. `styles.css`.

## 2026-12-23: Clearer text in "A day at your counter"
- Owner request: every grey word in the section (times, numbers, closed headings, and the small text inside the ZAP POS window, phone and day bar) is brighter in dark mode and darker in light mode. Done by setting `--muted` and `--text` on `.day` only; sizes and layout unchanged. `styles.css`.

## 2026-12-23: Section labels are clearer
- Owner request: the small label above each heading (`.kicker`) is 13px, white in dark mode and deep blue in light mode, with a brighter icon (the hero's bolt is yellow in dark mode). `styles.css`.

## 2026-12-23: Small notes beside buttons are readable
- Owner request: the version line under the Download button is bigger and uses `--lead` instead of grey; the three points under the Internet switch are 16px, bold, with bigger green ticks; the three points under the video match them; the words around the circle in "Why shops pick ZAP POS" are bigger and clear (design and ball unchanged); the plan receipts use dark, bolder ink and the footer (description, contacts, links, bottom line, icons) is near-white and bigger; same clearer colour for "Same login as the POS app" and the version line on `/download`. `styles.css`.

## 2026-12-23: Closing section text is easier to read
- Owner request: the line under "Ready when the internet isn't." is bigger (19 to 23px), bolder and near-white instead of grey, on every page that ends with it. Words unchanged. `styles.css` (`.final p`).
- So did every other section intro on the home page (shop types, jobs, video, counters, plans, questions); the hero's description keeps its size and only gets the clearer colour.
- The intro line of "Why shops pick ZAP POS" and the text of the owner app section got the same treatment, in both themes (`.why-lead`, `.oa-lead`, `.oa-pt`; new colour token `--lead`).

## 2026-12-23: Every feature on one page (/pos-features)
- Owner request: all of ZAP POS's features on the website, readable by Google. New page `/pos-features`: 204 features in 22 groups, each checked against ZAP POS 1.9.204 (its screens, settings and release notes). Features that need the Brand plan are marked, matching the plan table. New page block `featureGroups` (`components/FeatureList.jsx`, `.fl*` in `styles.css`): groups open and close; phones start with only the first open; the whole list is in the built HTML. **When a feature ships or a plan changes, update this list.**
- Linked from the home page (button "See every feature" under the feature cards, `shops.featuresAllLabel/Href`), the footer and five pages.
- Checked all 118 older pages (owner request): 23 topic pages got feature cards for what shipped in 1.9.193 to 1.9.200 (split payment, offers and coupons, udhaar with a limit, wholesale prices, own logo, kitchen screen, scale, ready sizes, installments, partners), plus the profit guide and the Karachi wholesale answer.
- Lines that 1.9.187 to 1.9.204 made out of date: "Coming soon" removed from kitchen notes, add-ons and one menu for all branches (and 14 comparison pages); the Nosh page now says there is a kitchen screen; the mobile shop page has warranty, installments and trade-in; the owner app page says products can be added from the phone; an Urdu interface is no longer called "planned" (dropped by the owner on 15 Dec).

## 2026-12-23: Prices on the ZAP POS facts page
- Owner-approved: `/zap-pos-facts` now gives the price of every plan and answers "How much does ZAP POS cost?", so Google and AI answers can quote it from one page. Prices match the published plans: **when a plan price changes, change this page too**. `landing-content.json`.

## 2026-12-23: Home page meta description leads with the brand
- Owner request: the home page's meta description now starts "ZAP POS is POS software for shops, pharmacies and restaurants in Pakistan" and gives the lowest monthly price (Rs 2,299, billed yearly). Title, share tags, structured data and page content unchanged. `index.html`.
- Same day, owner request: added "cloud-connected" (not "cloud-based": billing runs on the shop's PC; every plan has cloud backup) and "billed yearly" after the price.

## 2026-12-23: Hero words level with the tiles
- Owner report: the left side sat too low on laptops (a side effect of the room reserved for the receipt on 22 Dec). The left column now starts level with the top tiles. `styles.css`.
- Owner report: the blue network behind the monitor ended in a hard straight edge. Its fade now reaches zero before every side of the canvas (`.hero-waves` mask).

## 2026-12-23: Smoother "From shutter up to lights out", larger text
- Owner request: same design, calmer motion, clearer text. A new moment no longer shows the old one's state for a frame (the beats are kept with their moment; counted totals start at 0), columns no longer resize while fading, the old screen leaves before the new one arrives, slower easing throughout, hovering needs a short rest, and on phones the section keeps one height. The phone version is about a quarter shorter than before (about 950px, was 1254): a shorter window without the search bar, status line and extras, the words across the full width. Titles, text and the figures in the window are larger and darker. `Day.jsx`, `.dw*` in `styles.css`.

## 2026-12-23: The ball on the "Why" ring moves in step with the badges
- Owner request: the ball used to circle on its own clock, so it ran through the words while another badge was lit. It now hops from badge to badge: it leaves the lit one, travels along the ring, fades out at the next, and that badge lights up. The ring, colours and layout are unchanged. `Why.jsx`, `.why-dot` in `styles.css`.

## 2026-12-23: Blue "View all businesses" button
- Owner request: the button under the shop types is the blue primary button instead of the white outline one. `Shops.jsx`.

## 2026-12-23: Black cards for the shop types
- Owner request: the nine shop tiles under "Tell us what you sell" are black cards in both themes: the photo on top, the name, line and arrow on black below it. The arrow moved off the photo and is hidden on phones. Text on these and on all the other black cards (features, four jobs, reasons, reviews) is larger and near white, so it reads easily on black (owner request). `Shops.jsx`, `.sh-*` in `styles.css`.

## 2026-12-23: Black cards for the reasons list and the reviews
- Owner request: "Key reasons shops choose ZAP POS", the review cards and the review score card use the same black as the other cards, in both themes. Reasons: solid blue ticks and a thin line between rows. Reviews: brighter text, square avatars, short reviews in larger type; every review is still word for word. New tokens `--black-card` and `--black-line` in `styles.css` (all black cards use them); `Reviews.jsx` adds the class `short` under 60 characters.

## 2026-12-22: Blue ticker no longer covers the hero receipt and tiles
- Owner report: on windows about 1150 to 1300px wide the tilted blue line covered the receipt and the lower tiles. The hero stage now reserves the room they hang into (130px) and the hero has more space at the bottom (104px). The scene itself is unchanged. Also: the laptop hero layout now runs up to 1539px (was 1319px), because the last tile ("Printer support") was cut off at the right edge between 1320 and about 1500px. `styles.css`.

## 2026-12-22: Black cards for "One app, four jobs"
- Owner request: the four job cards match the black "Every shop gets" cards in both themes: coloured icon, tag and ticks (green, orange, purple, blue), whiter text, and a sample piece of the product along the bottom (bill, stock by size, staff PINs, weekly sales). Phones show the cards without the pieces. `Jobs.jsx`, `jobs.note`, `.job*` and `.jp*` in `styles.css`.

## 2026-12-22: Feature cards on phones: two a row, no product pieces
- Owner request: on phones the black "Every shop gets" cards are back to two per row with icon, title and text only; the product pieces and the sample-figures line show on laptops only (`styles.css`, 900px block).

## 2026-12-22: Black cards for "Every shop gets"
- Owner request: the six feature cards are black in both themes. Each keeps its coloured icon and text and shows a small sample of the product (bills saved offline, FBR receipt, counters' stock, branch sales, owner app, nightly backups). Phones: one row to swipe. New `components/FeatureCards.jsx`, `shops.featuresNote`, `.sh-feat*` and `.fp*` in `styles.css`.

## 2026-12-22: Menu for all branches and API keys (owner page), cloud API (draft, not live)
- Owner request after the Hulm POS comparison: restaurant chains and an API for other software, both on the Brand plan. Nothing on the public website changes (SEO freeze until mid-January); only the account page, the schema and a new edge function.
- **Menu for all branches** (account page → Me → Menu for all branches on a phone; the side menu on a computer): the owner adds and changes menu items once (name, category, dish or product, price, tax for branches that don't have it yet, barcode, on the menu today, taken off for good), or starts the menu from one branch's products. Each branch shows Up to date or Waiting and any item it couldn't apply, with the reason. Calls `my_chain_menu`, `my_chain_save`, `my_chain_from_branch` from the desktop repo's `cloud/0017_chain_menu.sql`; the branch side is ZAP POS 1.9.203 (desktop migration 0066).
- **API keys** (Me → API keys; side menu on a computer): make a key (shown once, only its SHA-256 kept), see when each was last used, switch one off. A short help for the developer lists the address, the header and the calls. Schema §32: `zap_cloud.api_keys`, `my_api_keys`, `my_api_key_create`, `my_api_key_revoke`, and `api_v1` (service role only).
- **Edge function `api`** (`supabase/functions/api`, deploy with `--no-verify-jwt`): `GET /functions/v1/api/v1/{branches|products|sales|daily-totals|low-stock|menu}` with `X-Zap-Key`. Hashes the key, then `api_v1` checks it, the plan (`owner_app_allowed`) and 120 calls a minute. Read only; never costs, customer names or phone numbers. Developer notes: `docs/API.md`.
- Files: `supabase/schema.sql` (§32), `supabase/functions/api/index.ts`, `docs/API.md`, `src/account/ChainTools.jsx` (new), `PhoneConsole.jsx`, `OwnerConsole.jsx`, `landing-content.json` (`account.owner.app.chainMenu`, `apiKeys`, `chain`, `api`), `admin/admin.css` (small block at the end).
- Go-live order: run desktop `cloud/0017_chain_menu.sql`, then schema §32, in Supabase; deploy `api`; merge this; publish ZAP POS 1.9.203.

## 2026-12-22: Review star markup removed, visible reviews kept
- Owner approved as a standalone release (SEO audit item 5): the home page's SoftwareApplication JSON-LD no longer has `aggregateRating` (5 from 4) or the four `review` entries. They copied the shop's own Google Business Profile reviews, and Google's review snippet rules don't allow a business to use reviews it controls, including ones embedded from Google, for search stars.
- The visible reviews section (`Reviews.jsx`, the 4 Google reviews, stars, text and "From 4 Google reviews") is unchanged. Organization, WebSite, SoftwareApplication with its offers and the demo VideoObject are unchanged.
- `scripts/prerender.mjs` no longer strips review markup from inner pages (there is none to strip).
- Files: `index.html`, `scripts/prerender.mjs`, `CLAUDE.md`, `docs/ARCHITECTURE.md`.

## 2026-12-22: Search titles for the Nosh and Loyverse comparisons
- Owner approved (titles only; descriptions, headings, content and prices unchanged): people searching "nosh pos" (27 showings, position 5.5) and "posloyverse" (72 showings, position 10) are choosing a system but did not click. `/zap-pos-vs-nosh`: "Nosh POS Price in Pakistan: Plans, Onboarding Fee vs ZAP POS" (the page lists Nosh's plan prices and one-time onboarding fee). `/zap-pos-vs-loyverse`: "Is Loyverse POS Free in Pakistan? Price, FBR & Add-ons" (the page says Loyverse is free with paid add-ons). Split from #14; its POS kya hai and Dukan ka hisab titles are not part of this change.
- File: `landing-content.json` (`pages.items[].seoTitle`, two pages).

## 2026-12-22: Links in feature cards and steps, and links that look like links
- Owner request: clean up every place the site showed raw `[words](/page)` link code, in one change, keeping wording, layout, addresses, prices and buttons.
- Whole-site search of the built-in content (published Supabase content holds none): links sit in article text, FAQ answers, 6 feature cards (`/low-stock-alert-software`, `/owner-web-portal`, `/pos-for-retail-chains-pakistan` (3), `/pos-setup-onboarding-support`) and 1 step (`/pos-setup-onboarding-support`). Feature cards and steps printed them raw; they now go through `withLinks` like articles and FAQs. All 339 links point to existing pages.
- FAQ links (fixed earlier today) and the new card and step links inherited the plain text colour with no underline (site-wide `a { color: inherit }`), so they did not look clickable. They now use the article link style: brand blue (its own shade in dark mode; step tickets stay white paper, so they keep the light-theme blue), underlined.
- Files: `components/InfoPage.jsx`, `styles.css`, `docs/ARCHITECTURE.md`.

## 2026-12-22: Yearly vs monthly price made plain, calculator box, FAQ links fixed
- Owner request (buyer-focused audit follow-up): a buyer should never see Rs 2,499 in Google and Rs 2,299 on the page without knowing why. Prices are the published plans (Dukaan 2,499 monthly, 27,588 a year = 2,299 a month; Brand 5,499 monthly, 62,388 a year = 5,199 a month per branch).
- Plan receipts (home and /plans, `Pricing.jsx`): the yearly view keeps "billed yearly" and adds "Rs 2,499 if paid monthly" (Brand: "Rs 5,499 if paid monthly"); the monthly view now says "billed monthly". Words in `pricing.billedYearly`, `billedMonthly`, `ifMonthly` (`{price}` = the plan's monthly price). The yearly total is still never shown.
- Home `index.html` description (and og/twitter): "Rs 2,499 a month or Rs 2,299 billed yearly, free trial" (148 characters, fits a Google result). Title unchanged ("Rs 2,499/mo" is the monthly price). JSON-LD offers say the price is paid monthly and give the yearly per-month price.
- "Why ZAP POS" point: "Rs 2,299 a month billed yearly, or Rs 2,499 monthly". `/fbr-invoicing`: title drops "from" (Rs 2,499 is not the lowest price), description and page text give both prices.
- `/sales-tax-calculator`: one "Running a shop?" line under the calculator linking to FBR integrated POS and plans (`calculator.pos`, `.calc-pos`). Title and description unchanged: they already lead with "Sales Tax Calculator Pakistan 2026" and 18% GST (changed 16 Dec; most of the 805 impressions came before that).
- 12 FAQ answers on 7 pages (owner web portal, activity log, setup and support, retail chains, KOT, table management, vs Hulm) showed raw `[words](/page)` text to visitors and in the FAQPage structured data. They now draw as links (`InfoPage.jsx` uses `withLinks` for answers) and prerender writes real `<a>` links into the FAQ answer text.
- Checked and left alone: the WhatsApp button already stays on screen on phones and computers on every page (`WhatsAppFloat`, tracked as `whatsapp`), and the demo buttons open WhatsApp too, so no second button. Sitemap: 118 addresses, 0 errors, 0 warnings in Search Console (read 22 Dec); every page Google shows is a sitemap address. No public page is `noindex`; only the private `/account/`, `/admin/`, `/invoice/` and `/unsubscribe/` pages are, on purpose. Which three addresses Search Console lists as not indexed needs its page report (not readable through the connector).
- Files: `index.html`, `components/Pricing.jsx`, `components/TaxCalculator.jsx`, `components/InfoPage.jsx`, `scripts/prerender.mjs`, `landing-content.json`, `admin/sections.js`, `styles.css`, `docs/ARCHITECTURE.md`.

## 2026-12-22: Footer fixes: buyer words, missing shop pages, no repeated links
- Owner request: keep the existing footer and its layout, fix only what needs fixing.
- "For your shop": "Pharmacies" is now "Pharmacies & medical stores" and "Supermarkets" is "Supermarkets & departmental stores" (the words in those pages' new headings); added the five shop pages the footer left out: Fast food & takeaway, Mobile phone shops, Auto parts shops, Stationery & book shops, Toy & gift shops.
- "Explore": "FBR invoicing" is now "FBR integrated POS" (the page's title since today). Removed "POS kya hota hai?", which repeated the Guides link to the same page.
- "Guides": added "Free POS software?"; "Inventory software" is now "Shop management software" (the page's heading since today); removed "Cloud vs offline POS", which repeated the Compare link.
- Published content has no `footer.groups`, so these built-in links are what the live site shows.
- File: `landing-content.json` (`footer.groups`).

## 2026-12-22: Buyer words on six pages, and the page recorded with every tap
- Owner request: judge site work by shop owners who contact or buy, not by traffic. Search Console (28 days to 20 Dec) shows buyer searches landing on the home page or ranking 23 to 90; the words owners type are missing from the page that should rank.
- `/pharmacy-pos`: title "Best POS Software for Pharmacy & Medical Store in Pakistan", heading "POS software for pharmacy and medical store." ("pos software for medical store" showed only the home page, at 9).
- `/fbr-invoicing`: title "FBR Integrated POS Software in Pakistan, from Rs 2,499/mo"; description and page text say the integration is included in every plan, from Rs 2,499 a month (Dukaan plan, "FBR invoicing included"). "fbr pos software / integration / invoice" ranked 60 to 93.
- `/pos-software-price-pakistan`: title leads with the software price ("POS Software Price in Pakistan & Card Machine Charges"); "pos software price in pakistan" (a buyer) ranked 23, while card-fee searchers want a bank.
- `/supermarket-pos`: "departmental and general store" in the title, kicker, heading and description ("pos software for departmental store" showed only the home page, at 8).
- `/inventory-software-pakistan`: title "Shop Management Software in Pakistan: Stock & Inventory" and heading "Shop management and inventory software:" ("shop management software in pakistan" ranked 54).
- `/pos-mobile-app`: the mobile phone shop page is now its first related link ("mobile phone shop pos" sent clicks to the owner-app page).
- **Page on every event:** `events.page` holds the page's path ("/pharmacy-pos", no query string or #part), sent with visits and clicks (`lib/track.js`). Admin → Analytics has a card "Pages where people tapped to contact" (demo, WhatsApp, call; `admin_stats().contactPages`). Before, taps could not be tied to a page. **Run `supabase/schema.sql` before this reaches the live site**, or the site's event inserts are refused for the unknown column.
- Files: `landing-content.json`, `lib/track.js`, `admin/Analytics.jsx`, `supabase/schema.sql` (§8 column, grant, `admin_stats`), `CLAUDE.md` (privacy rule).

## 2026-12-22: Call buttons and a "your kind of shop" box on guide pages
- Owner request ("make sure the guides connect to the pages where they can contact me … call me, text me on WhatsApp"): every inner page's top buttons now have a third one, "Call 03390035603" (tap to call, `tel:+92…` made from the published `brand.phone`; hidden while the number is a placeholder). The number in the FAQ chat header is tap-to-call too.
- Guide pages (pages with an `article`) get a box before the FAQ: "Run a shop? See ZAP POS for yours." with links to eight shop-type pages (pharmacy, restaurant, supermarket, kiryana, clothing, bakery, mobile phone shop, hardware) and WhatsApp and Call buttons, full width on phones.
- Calls are tracked as `call` ("Tapped to call" in Analytics).
- Files: `components/InfoPage.jsx` (`telHref`, hero Call button, `.ip-shopcta` box, tap-to-call in the chat header), `landing-content.json` (`pages.callLabel`, `pages.shopCta`), `admin/sections.js` (labels), `admin/Analytics.jsx` (click label), `styles.css` (`.ip-shopcta*`, `.chat-who small a`).

## 2026-12-22: Price and free trial in the home and price-guide search listings
- Owner request: more clicks from Google, not more showings. Search Console (28 days to 20 Dec): the home page shows for "pos", "pos software" and "billing software" on phones at positions 5 to 9 with no clicks; the price guide shows for "pos fee", "pos charges" and "pos machine charges" (shop owners asking about card machine fees) at positions 7 to 9 with no clicks.
- Home (`index.html` title, description, og and twitter tags): "POS Software in Pakistan: Offline, Rs 2,499/mo | ZAP POS"; the description ends "From Rs 2,499 a month, free trial." Price and trial are the published Dukaan plan and pricing line.
- `/pos-software-price-pakistan`: title "POS Charges in Pakistan: Card Machine Fee & Software Price"; the description opens with the bank card-machine cut (up to 2.5%, as the page's own FAQ says) before the software price range.
- Files: `index.html`, `landing-content.json` (`pages.items[].seoTitle`, `seoDescription`).

## 2026-12-22: Plain "POS software for …" headings and "Best POS Software for …" titles on shop-type pages
- Owner request (phone visitors don't click or contact; "I want clicks"): each shop-type page now opens with what it is. The big heading (H1) reads "POS software for pharmacy." (restaurant & cafe, supermarket, kiryana store, bakery, clothing store, shoe store, cosmetics shop, mobile accessories shop, hardware store, auto parts shop, stationery & book shop, fast food & takeaway, toy & gift shop, mobile phone shop), with the old slogan kept as the highlighted second line (mobile phone shop: "Every IMEI on the bill."). Before, the heading was only the slogan ("Never sell an expired strip again.").
- Search titles, owner's wording: "Best POS Software for Pharmacy in Pakistan | ZAP POS" and the same pattern for the other 14 pages (brand dropped where it would pass 60 characters). Descriptions unchanged.
- File: `landing-content.json` (`pages.items[].title`, `titleHighlight`, `seoTitle` for 15 shop pages).

## 2026-12-21: No opening cover, and every FAQ block has a heading
- Owner request after the site audit ("Fix cover and FAQs").
- **Opening cover removed:** the first page of every visit was covered by a full-screen ZAP POS logo for about 1.5 s (it began fading at 1.15 s). Everyone who arrives from Google is on a first visit, so all of them waited before seeing the page. The page now shows at once. The logo stays in the header. Removed the `.splash` markup, the `zap-splash` session check in the head script and all `.splash*` / `splash*` CSS (no dead code left).
- **FAQ headings:** 12 pages had FAQs but no `faqTitle`, so their FAQ block printed an empty `<h2>` (screen readers announce it, and search and AI tools lose the block's label). Added titles: sales tax calculator, FBR invoice verification, Tier-1 retailers, FBR POS ID, POS software price, offline POS options, and ZAP POS vs Nosh, Candela RMS, Corn POS, Hulm, Foodnerd and CISePOS. `InfoPage`'s block heading now prints no `<h2>` when a title is empty, so a page added later can't bring the empty heading back.
- Published content (`site_content`) has no `pages` key (checked 2026-12-21), so these defaults are what goes live.
- Files: `index.html`, `src/styles.css`, `src/components/InfoPage.jsx`, `src/content/landing-content.json`, `docs/ARCHITECTURE.md`.

## 2026-12-21: Owner app sheets scroll when taller than the screen
- Owner report (Android, after trying Scan): the Add product sheet would not scroll.
- **Cause:** the bottom sheets (`.own-sheet-card`) had no height limit, so a sheet taller than the screen (Add product, about 900px on a phone) was pushed up past the top edge and its first fields (Product name) could not be reached. The scanner itself left nothing behind; it only made this show once the keyboard was closed.
- **Fix:** a sheet is at most the screen's height (minus the status bar and 12px) and scrolls inside itself (`overflow-y: auto`, `overscroll-behavior: contain`, so the page behind doesn't move).
- Tested in headless Chrome at 412×780 with a fake camera: before, the sheet's top sat 125px above the screen and couldn't scroll; after, it scrolls down and back to Product name, before and after a scan, and the scanned number stays in the Barcode box.
- Files: `src/admin/admin.css`.

## 2026-12-21: Scan a barcode with the phone camera (owner app, Add product)
- Owner request (screenshot of the Add product form on his Android phone): fill the Barcode box by pointing the phone's camera at the product instead of typing the number.
- **Button:** a **Scan** button sits beside the Barcode (optional) box. Tapping it opens the camera full screen with a box in the middle; the number fills in by itself and the camera turns off. Typing still works as before.
- **Camera permission** is asked only when Scan is tapped. If the camera is blocked, missing, busy in another app or fails, the screen says so in plain words and "Type the number instead" puts the cursor in the Barcode box.
- **Reader:** the browser's own `BarcodeDetector` where it reads all five formats (Chrome on Android); otherwise `@zxing/library` (new dependency, MIT), loaded only then as its own file (~100 KB gzipped), so iPhone Safari and the installed iPhone app work too. Formats: EAN-13, EAN-8, UPC-A, UPC-E, Code 128. A number is used only after it is read twice, so a half-seen code can't fill the box. ZXing reads the middle band of the picture, taking turns between a wide and a narrow band.
- **Headers:** `Permissions-Policy` was `camera=()` for the whole site, which blocks the camera. It is now `camera=(self)` for `/account/` only; every other address keeps `camera=()` (`vercel.json`). The CSP is unchanged (the reader is a file from our own `/assets`).
- Tested in headless Chrome with a fake camera: EAN-13, EAN-8, UPC-A and Code 128 pictures fill the box in under 1.5 s; the native path with a stand-in detector; blocked and missing camera messages; Escape and Cancel close only the scanner and the camera stops. Not tested on a real phone here.
- Files: `src/account/BarcodeScan.jsx` (new), `src/account/PhoneConsole.jsx` (Scan button in the Add product sheet), `src/content/landing-content.json` (`account.owner.app.scan*`), `src/admin/admin.css` (`.pa-inline input`, `.pa-scan-btn`, "Barcode scanner" rules in the owner app block), `vercel.json`, `package.json`.

## 2026-12-21: The owner app is part of the Brand plan
- Owner request: only shops on a Brand key get the phone app; a Dukan key and a demo key get no phone access; ZAP's test key gets everything.
- Before this, any shop whose main PC synced could use the app: a Dukan shop fully, a demo shop never synced so it saw "Connect your first branch".
- **Rule (schema §31):** `owner_app_allowed(lead)` is true when the shop has an active key of type `brand`, `test` or `licence` (keys made before plans, so the current client keeps the app until the owner decides). `my_app_access()` tells the account page `{ allowed, plan }`.
- **Server:** every owner-app function (`my_branches`, `my_transfers`, `my_sales`, `my_shifts`, `my_support`, `my_products`, `my_parties`, `my_ledger`, `my_purchases`, `my_categories`, `my_branch_categories`, `my_command`, `my_commands`) now also requires `owner_app_allowed`, added by a re-runnable block that edits their "l.user_id = auth.uid()" line. A Dukan or demo login gets no branches and its phone commands are refused. Run §31 again after any desktop `cloud/*.sql` that redefines one of them.
- **App:** `OwnerConsole` asks `my_app_access()` first; a Dukan, demo or key-less shop sees "The phone app comes with the Brand plan" (text per plan, WhatsApp button to ask about Brand), then its plan, invoices and payments and Log out. Same screen on a computer. If the check fails (offline, or a database without §31) the app opens as before and the server still decides.
- Tested in the live database inside a transaction that was rolled back: licence and Brand keys see their branches, Dukan and demo get none and a phone command is refused, the test key sees everything, and §31 runs twice without error.
- Files: `supabase/schema.sql` (§31), `src/account/OwnerConsole.jsx` (`AppLocked`), `src/content/landing-content.json` (`account.owner.locked*`), `src/admin/admin.css` (`.pa-locked`, `.pa-lock`).

## 2026-12-21: Owner phone app fits every screen, no blue bars, cleaner look
- Owner request (screenshots from his Android phone): the installed app had solid blue strips over the phone's status bar and navigation bar, Home's right-hand tiles and the greeting ran off the right edge, and Me showed a big empty gap.
- **Cause:** the owner's name is saved as his email, and the greeting showed it in 30px type. Grid columns were `1fr`, which can't shrink below their content, so that one long line widened every grid on the screen; on Me the profile block was centred in that too-wide column, off screen (the gap).
- **Fixes:** every phone grid column is `minmax(0, 1fr)`; long names, emails and amounts wrap or shrink (`clamp()`) instead of pushing the screen wider; the name is never an email: `displayName()` / `helloName()` (`ownerData.js`) use the person's name or else the shop's name, also in the wide console's greeting and user badge.
- **Bars:** `theme-color` is the app background (`#fbfcfe`) in `account/index.html` and `public/account/manifest.webmanifest`, and `src/account/main.jsx` keeps the meta equal to `--bg` when light/dark is switched, so Android colours its bars like the page. An installed app picks up the manifest change when Chrome next updates it.
- **Tablets:** the phone app is now used on phones and tablets (`isPhone()`), not only below 700px; content is a centred column of at most 720px, Home shows 3 tiles a row from 560px, the bottom bar is at most 560px wide.
- **Look:** soft card shadows in light mode, Me opens with a profile card (avatar beside name, email and plan), list separators drawn with a line (the old inset shadow also drew a stray line down the left edge), a light press on tap (off with reduced motion), tab labels never overflow.
- Files: `src/account/{PhoneConsole,OwnerConsole}.jsx`, `src/account/ownerData.js`, `src/account/main.jsx`, `account/index.html`, `public/account/manifest.webmanifest`, `src/admin/admin.css` ("Owner app on a phone" block).

## 2026-12-19: Plans → Dukan plan key and Brand plan key (ZAP POS 1.9.199)
- Owner request: in Admin → Plans, **New licence key** is replaced by two buttons, **Dukan plan key** and **Brand plan key**, beside New demo key. No other new buttons; Test keys is unchanged.
  - **Dukan:** the main PC only, no counters (counters = 1).
  - **Brand:** the main PC and no limit on counters (the key carries 50; ZAP POS 1.9.199 reads the Brand flag as no limit).
- The list shows each key's kind (Dukan, Brand, Demo, or nothing for a key made before plans) and "Main PC only" or "No limit" in Counters.
- **Upgrade to Brand** on an active Dukan row: a Brand key for the same client and shop code, starting today and keeping the Dukan key's end date (changeable). It replaces the Dukan key (plan_codes_replace), so the shop's main PC applies it by itself at its next check when online, or the owner types it in Settings → Plan offline. Counters can be added at once, with no reinstall and nothing lost. Renew keeps the key's plan; a key made before plans can still be renewed as "Licence (old)" with its own counters.
- **Counters** on a Brand row: the shop's PCs as its main PC registered them, with **Block** and **Unblock**. The main PC refuses a blocked counter after its next check (every 30 minutes when online); an offline shop keeps the list it last heard and keeps working.
- `make-plan-code`: new `plan: 'dukan' | 'brand'` (never with demo or test); records `plan_kind` and answers `plan`. `plancode.ts`: flags 4 (Dukan) and 8 (Brand), one kind per key, matching ZAP POS's `PlanCode`.
- Schema §30 (safe to re-run): `plan_codes.plan_kind`, generated `plan_codes.key_type` (test, demo, dukan, brand or licence), trigger `plan_codes_plan_guard`, table `blocked_counters` (admins only), `admin_branch_counters(branch_code)`, and `licence_status` now also answers `blockedCounters`.
- Files: `admin/PlanCodes.jsx`, `admin/AdminApp.jsx`, `supabase/functions/make-plan-code/{index,plancode}.ts`, `supabase/schema.sql`.

## 2026-12-19: Phone-friendly search titles for three guide pages
- Owner request (mobile click rate): Search Console, last 28 days to 17 Dec, shows phones 12 clicks from 1,667 showings (0.72%) against desktop 29 from 1,036 (2.8%). Most phone showings are hidden searches or name searches for other products ("posloyverse", "zap"); the titles below are the pages where a visible phone search could match better.
- `/fbr-invoice-verification`: title leads with the exact phone search "FBR POS invoice verification" (39 phone showings, position 7.8): "FBR POS Invoice Verification Online: QR, App or SMS 9966"; description shortened to the steps.
- `/pos-software-price-pakistan`: title cut from 68 to 57 characters so phones show it whole, and adds "Charges" for the "pos fee / pos charges" searches it shows for; description names the card machine charges the page covers.
- `/fbr-pos-id-registration`: title leads with "POS Number Kya Hota Hai?", the Roman Urdu search it appears for at position 4.6 with no clicks.
- File: `landing-content.json` (`pages.items[].seoTitle`, `seoDescription`). The published `site_content` row has no `pages` key (checked 19 Dec), so these defaults are what the live site uses.

## 2026-12-18: Admin → Test keys (the developer's own test keys for ZAP POS)
- Owner request: a new admin section, **Test keys**, where the owner makes a key for himself that opens ZAP POS with every feature, 50 PCs and no end date (31 Dec 2099), with none of a demo key's limits. ZAP POS 1.9.195 or newer shows "Test key" on every PC, prints TEST on receipts and offers Settings › Test key with the button that deletes everything and starts fresh. Clients' keys never show any of that.
- New test key: pick your own account (the one you sign in with in ZAP POS setup; setup only accepts a key made for the signed-in account) and a shop code of your own (default ZTEST). The list shows each test key with Copy code and Revoke. Test keys are left out of Plans, the Plans sheet and the Dashboard ring, which are about clients' keys.
- `make-plan-code`: new `test: true` (version 2 plan code with flag 2; counters 50, paid until 2099-12-31, starts today; never with `demo`; a shop code that belongs to another client is refused; the account's `pos_branch_code` is left as it is). `plancode.ts`: `payload(..., demo, test)`, `makeCode(..., demo, test)`, matching ZAP POS's `PlanCode.Make`.
- Schema §29 (safe to re-run): `plan_codes.test`, trigger `plan_codes_test_guard` (never demo and test; a test key's shop code can't be a client's).
- Files: `admin/TestKeys.jsx` (new), `admin/AdminApp.jsx` (nav "Test keys", sheet), `admin/PlanCodes.jsx` (`fmtCode` exported, `keyState` knows test keys, test keys filtered out), `admin/Dashboard.jsx`, `supabase/functions/make-plan-code/{index,plancode}.ts`, `supabase/schema.sql`.
- To go live: re-run `supabase/schema.sql`, then redeploy the edge function `make-plan-code`. Until then the Test keys page shows an error and no test key can be made.

## 2026-12-18: Three more shop types and a "View all businesses" button on the home grid
- Owner request: "Mobile shop" is now "Mobile & accessory shop"; three tiles added to "Tell us what you sell": Salon ("Every stylist bills on their own PIN"), Bakery ("Sold by weight, packet or piece", `/bakery-pos`, existing `bakery.webp`) and Computer shop ("Parts and accessories by barcode"). Each line is a feature the site already describes (staff PINs, sale by weight/packet/piece, barcode labels). Salon and computer shops have no page of their own yet, so their tiles open `/industries`.
- Salon and computer shop pictures are the owner's photos (`shops/salon.webp`, `shops/computer.webp`), cropped to 8:5 and saved at 960x600 (about 61 KB each). Their counter screens still show the photo's own screen, not ZAP POS.
- A rounded-rectangle "View all businesses" button (`btn btn-outline btn-lg`, arrow) under the grid opens the Business page `/industries` (nav "Business"); full width on phones under 600px. Tracked as `shop-types-all`.
- Files: `landing-content.json` (`shops.items`, new `shops.allLabel`, `shops.allHref`), `components/Shops.jsx`, `styles.css` (`.sh-all`), `admin/sections.js` (hint, labels), `admin/Analytics.jsx` (click label), `public/media/shops/{salon,computer}.webp`.

## 2026-12-18: New line under "One app, four jobs"
- Owner request: the subheading now starts with "Point of Sale": "Point of Sale billing, stock, staff and reports work together in one system on your shop's own PCs, so you never copy anything from one register to another." File: `landing-content.json` (`jobs.description`).

## 2026-12-18: New section "One app, four jobs"
- Owner request: a four-card section as the 4th home section (after the hero, "Tell us what you sell" and "A day at your counter"; the ticker strip is not counted). The layout idea came from a screenshot of another site, but the wording, tags and look are ZAP POS's own (brand blue tokens, Bricolage headings). Cards: Counter (fast billing, payments, FBR receipt, offline), Shelf (stock, low-stock alerts, sizes/batches/expiry, supplier bills and buying list), Team (counters on one stock, staff PINs, manager approval, branch transfers), Owner (reports, owner app, nightly backup); every point is a feature that already has its own page on the site.
- 4 cards across on a laptop, 2 on a tablet, 1 on a phone; works in light and dark (theme tokens only); lift + cursor glow on mouse hover only.
- Files: `components/Jobs.jsx` (new), `App.jsx`, `styles.css` ("One app, four jobs" block, 1100px and 720px rules, hover block), `landing-content.json` (`jobs`), `admin/sections.js` (tab "Four jobs").

## 2026-12-18: One WhatsApp message for every demo button
- Owner request: every "Book a free demo" button, on every page, now opens WhatsApp with "Hi, I'm interested in ZAP POS. Can you share more details? · ref ZP-XXXXX" (same style as the message the owner saw from Mint POS, with ZAP POS's own name and ZP- code). The old text said "share a free demo". Changed in `landing-content.json` (`demoWhatsApp.message`) and in the published `site_content` row (which overrides the file). Plan buttons keep their own text.

## 2026-12-18: Feature cards under the shop types
- Owner request: six cards under the shop grid, each with a coloured icon (same colours as the "Why" badges), a name and a short two-line detail: Works offline, FBR invoicing, Many counters, Multi-branch, Owner app, Nightly backup (the same wording as the "Why" section, so every line is already approved). Two columns on phones, three on laptops. Text in `shops.featuresTitle` and `shops.features[]` (`icon, title, text`); same admin tab "Shop types". Files: `Shops.jsx`, `styles.css` (`.sh-feat*`, hover lift in the hover block), `landing-content.json`.

## 2026-12-18: "Tell us what you sell" moved up
- Owner request: the shop types section is now the second section on the home page, right after the hero and its ticker strip (before "A day at your counter"). File: `App.jsx`.

## 2026-12-18: Pharmacy photo; Pharmacy is back on the home grid (Hardware tile removed again)
- Pharmacy photo with the ZAP POS screen added (`shops/pharmacy.webp`); the home "Tell us what you sell" grid has Pharmacy again instead of Hardware (the owner's original six: kiryana, pharmacy, clothing, restaurant, supermarket, mobile).

## 2026-12-18: Shop types page: 3D pictures removed, real photos used
- The ten 3D drawings in `public/media/industries/` are deleted. On `/industries` the cards for kiryana, hardware, clothing, restaurant, supermarket, mobile, fast food, auto parts, bakery, stationery and shoe now show the owner's shop photos with the ZAP POS screen on the monitor (`public/media/shops/*.webp`; new `fast-food.webp`, `auto-parts.webp`, `bakery.webp`, `stationery.webp`, `shoe.webp`, `pharmacy.webp`, `cosmetics.webp`). Every card now has a photo (cosmetics added last), so they show the real app screenshot (`public/media/shops/<slug>.jpg`). Send a photo and it replaces the screenshot.
- Files: `landing-content.json` (`pages` > industries > `shops[].img`), the images.

## 2026-12-18: Shop types: real shop photos with the ZAP POS screen
- The owner supplied photos of shop counters. The ZAP POS billing screen (taken from the site's own demo) was fitted onto each monitor, with the cashier's hand kept in front of it. The tiles now use them: `public/media/shops/{kiryana,hardware,clothing,restaurant,supermarket,mobile}.webp` (960x600, 57-107 KB).
- No pharmacy photo was supplied, so the Pharmacy tile became "Hardware & tools" ("By the box or by the piece", `/hardware-store-pos`). Send a pharmacy photo to bring it back. Extra photos (cafe, auto parts, fast food) are not used yet.
- Files: `landing-content.json` (`shops.items`), the new webp files, ARCHITECTURE row 4b.

## 2026-12-18: New section "Tell us what you sell" (shop types)
- New home section below "A day at your counter". Owner wanted a more creative idea, phone first, short and magazine-like (not a software window, which he rejected twice: tabs, then swipe cards). It is now a plain picture grid: six shop types (Kiryana & general, Pharmacy, Clothing & shoes, Restaurant & cafe, Supermarket, Mobile shop), each the shop's existing illustration (`public/media/industries/`), its name and one short line, opening that shop's own page. Two columns on a phone (about 960px tall in total), three on a laptop; the picture zooms slightly on hover (hover block only).
- Each line equals a feature that exists today (kitchen notes/add-ons and the kitchen screen are left out until 1.9.193 is published).
- Text and image paths are in `landing-content.json` (`shops`), admin tab "Shop types" (`sections.js`). Files: `components/Shops.jsx`, `App.jsx`, `styles.css`. Checked at 390, 320 and 1366px, light and dark, no sideways scroll.

## 2026-12-18: "Press Sell" hint highlighted in the counters demo
- Until the first sale, the line "Press Sell on any counter." is blue and bold, and the three Sell buttons give a slow soft ring (stops after the first tap; off for reduced motion). Class `.lan.idle` in `Counters.jsx` / `styles.css`.

## 2026-12-18: "Sell on one counter" demo on phones
- On a phone the demo was three tall, identical cards stacked on top of each other, which made little sense. It now keeps the laptop picture: the Master PC on top, the wires, and the three counters side by side (counter name and status, stock number, Sell button). The product (Denim Jeans, Rs 3,450) is shown once in a small chip above the Master PC instead of three times.
- Later the same day: the three narrow cards side by side still looked cramped on a phone, so on phones the counters are now one plain list (a table-like card): each row has the counter name and status, the stock number and a Sell button; the product line sits above the list. The wires are hidden on phones (laptops still show them). This replaces the "side by side" layout described just below.
- Third try, after the owner asked for "like the laptop view" but lighter: on phones the picture is the laptop one made small (Master PC, wires, three slim counters side by side: name, plain status word, stock, Sell), plus one plain line under it saying what just happened ("Counter 02 sold one. Every counter now shows 11.", `.lan-log` in `Counters.jsx`). The handwritten note is hidden on phones. This replaces the "plain list" described above.
- Quieter, more business-like look on phones: smaller square-cornered cards, a flat Sell button without the glow, smaller tabular figures, and a small capitalised status tag.
- Owner said it looked too cartoon, so the whole demo (phone and laptop) is flatter: the drawn jeans pictures are gone, the Master PC tags are plain grey icons (no green/orange/pink squares), its stock number is white (not yellow), corners are smaller, the dot pattern and the big glow shadows are gone, the handwritten note is now a plain grey line (`content: counters.note` is "Press Sell on any counter."), and cards lift 2px on hover instead of 6px. Files: `Counters.jsx`, `styles.css`, `landing-content.json`.
- Removed the phone-only chain line and its two packet spans (`spine-pulse`) and keyframes: the wires and their packets now work on phones too. Files: `components/Counters.jsx`, `styles.css`. Checked at 390 and 320px, light and dark, no sideways scroll.

## 2026-12-18: "A day at your counter" on small phones
- On phone widths the pretend window now shrinks with the screen (grid columns `minmax(0, 1fr)` on `.dw` and `.dw-main`), so nothing is cut off at 320px (the search box, the time chip and the status bar used to run past the edge).
- The phone in the last moment was covering the window's status bar and the tab labels sat under its home bar. It now sits 36px above the status bar, is a little shorter (`aspect-ratio: 9 / 18`) and has room for its tab labels. The status bar text no longer wraps (it is shortened with "..." on very small screens).
- Checked at 390, 360 and 320px: no sideways scroll. File: `src/styles.css` (the 900px block). No content or ARCHITECTURE change.

## 2026-12-18: Mint POS prices labelled clearly on the best-POS page
- An AI answer about ZAP POS (sent by the owner) gave ZAP POS's Brand plan as Rs 6,999 and Dukaan as Rs 3,499. Those are Mint POS's Zanjeer and Solo prices, which `/best-pos-software-pakistan` lists in Mint's section; that paragraph did not name Mint in its first sentence, and Mint's Solo price (Rs 2,499) equals ZAP POS's monthly Dukaan price, so the two were easy to mix up.
- The Mint section and its table row now say "Mint POS's own plans … These are Mint POS prices, not ZAP POS prices"; the ZAP POS section now says "ZAP POS's own plans". File: `landing-content.json`.

## 2026-12-17: SEO pass from Search Console data (titles, FBR fee wording, links)
- Search Console (24 days): 30 clicks, 2,167 impressions, 1,789 of them in Pakistan; indexed pages 81, not indexed 6. Goal searches are still far down ("fbr pos invoice" about 62, "best pos software in pakistan" about 72), while the verification, POS ID and Tier-1 pages already sit at 6 to 10.
- `/fbr-invoicing` (the page meant to win "fbr pos invoice", then at about position 55 to 62): title now "FBR POS Invoicing System in Pakistan | ZAP POS" (matches "fbr pos invoicing system"); the meta description no longer says "no extra fee", because the body correctly says FBR's own Rs 1 fee per bill is added (the integration itself is included).
- `/fbr-invoice-verification` (157 impressions, 0.6% CTR): new title and description. `/pos-software-kya-hai`: description opens with the answer. `/pos-software-price-pakistan`: title carries the monthly price range (no yearly totals).
- `/fbr-pos-integration-guide` now links to `/fbr-invoicing` with the words "FBR POS invoicing system" (the verification page already did), so Google sees one main page for that search.
- Home page title (also og:title and twitter:title in `index.html`) now leads with the main search: "POS Software in Pakistan That Works Offline | ZAP POS" (was "ZAP POS | POS & Billing Software in Pakistan, Works Offline"), following the outside audit's keyword-to-page map (home = "POS software Pakistan").
- Checked at 390px: the FBR, price, verification and calculator pages show the H1, answer and demo/WhatsApp buttons in the first screen, so the low mobile click rate is a search-snippet problem, not a page-layout one.
- Only `landing-content.json` changed (the published Supabase copy has no `pages` key, so these defaults are what goes live).

## 2026-12-17: demo keys (1 week to 1 month, one PC, nothing in the cloud)
- Admin → Plans → **New demo key**: pick any lead, a shop code and 1 week / 2 weeks / 3 weeks / 1 month. The key starts today (Pakistan time), has one counter and is shown in the table as "Demo · N days left". It needs ZAP POS 1.9.192 (older versions say the key is for a newer version).
- A demo shop works on its main PC only: no counters, cloud sync, cloud backup or phone app. This is enforced inside ZAP POS (database + server), not only by hidden buttons, so the customer can't switch it on.
- A demo can never be added to a shop that has a full key (edge function and trigger `plan_codes_demo_guard`), and its shop code can't be another client's. A full key made with the same shop code replaces the demo (row action "Make full key"); the owner then connects the cloud in ZAP POS Settings.
- Schema §28: `plan_codes.demo`, the guard trigger, `licence_lookup()` also answers `demo`. Edge function `make-plan-code` takes `demo: true` + `days` (7–31) and signs a version 2 code (`plancode.ts`); full keys stay version 1. Files: `supabase/schema.sql`, `supabase/functions/make-plan-code/*`, `admin/PlanCodes.jsx` (`DemoKeySheet`), `admin/AdminApp.jsx`.

## 2026-12-17: every WhatsApp click opens the chat with the message already typed
- Owner request (seen on a competitor's site): wherever a visitor clicks to ask for a demo or to message us, WhatsApp opens to `brand.phone` with the message and a `ZP-XXXXX` code typed in, so each chat can be matched to the click that sent it. Before, only the `#demo` buttons did this; now also the FAQ's WhatsApp button and the corner WhatsApp button (new text `demoWhatsApp.askMessage`: "Hi, I'm interested in ZAP POS. Can you share more details? · ref {ref}") and the **Book a free demo on WhatsApp** link on the sign-in page (`/account/`, the demo message). Pricing buttons keep their plan message. Without script the buttons keep their plain WhatsApp link.
- Message building moved to `src/lib/whatsapp.js` (`whatsappUrl`, `waNumber`), used by `App.jsx` and the account page. The admin hint for Demo on WhatsApp lists the three texts. Files: `src/lib/whatsapp.js`, `App.jsx`, `account/SignInFlow.jsx`, `account/AccountApp.jsx`, `landing-content.json`, `admin/sections.js`. Checked in a browser: the hero demo button, the FAQ button and a plan button each open the right text. The sign-in page link was not clicked in a browser.





## 2026-12-17: Product description and photo from the owner's phone
- Owner request (preview approved; photo added the same message): the Add product sheet has **Description (optional)** (up to 500 letters) and **Add a photo** (camera or gallery). The product's edit sheet shows its description (from the phone records, `description`) to change, and a photo button that sends the picture at once (`set_photo`); the description goes with Save change (`set_description`), one change at a time as before. Photos are made small on the phone first (`shrinkPhoto`: up to 900 px, JPEG, under about 520 KB as base64; a transparent picture gets a white background). Needs ZAP POS 1.9.189 on the main PC (desktop 0056, cloud 0015 applied); older main PCs get `cmdUpdatePc`.
- Files: `src/account/PhoneConsole.jsx` (`shrinkPhoto`, `PhotoPick`), `src/components/Icons.jsx` (`camera`), `src/admin/admin.css` (`.pa-form textarea`, `.pa-photo`), `content/landing-content.json` (`account.owner.app` strings).

## 2026-12-17: Categories from the owner's phone, buying-list count
- Owner request (preview approved): the phone's Add product form has a Category choice (one branch's categories with their ids from the new `my_branch_categories()`, sub-categories as "Main › Sub") and a "+ New" link; Me → Categories has "+ Add category". The New category sheet (branch, name, optional main category) sends the `save_category` command (cloud 0013, applied; desktop 1.9.188 migration 0055 runs it with the usual category rules). A category made from the add-product form is picked for that product at once ("Use it for the product"), and new categories show in the forms before the next sync. A main PC older than 1.9.188 answers "unknown command"; the phone says to update it.
- Sub-categories (owner request the same evening): Me → Categories has **Add category** and **Add sub-category** side by side. The sub-category sheet needs a main category (the button stays off until one is picked); the Categories list shows each sub-category indented under its main one ("Under Grocery"), from the new `parent` field of `my_categories()` (cloud 0014, applied). The Add product "+ New" sheet keeps "Make it a sub-category of (optional)".
- Buying list: the Stock tab button shows how many items are low or out ("Buying list (8)"), and Home shows "8 items to buy: see the buying list" when there are any.
- Files: `src/account/PhoneConsole.jsx`, `src/admin/admin.css` (`.pa-inline`, `.pa-link`), `content/landing-content.json` (`account.owner.app`: category and buying-list strings, `cmdUpdatePc`).

## 2026-12-17: New home demo video ("every kind of shop")
- Owner asked to replace the home demo with the new video: 1:47, 1920x1080 (8.6 MB, H.264 + AAC, faststart), Urdu voice (TTSMaker, Rohan, enhanced), soft original music. It shows 13 shop types with their screens (restaurant, cafe & fast food, mobile shop, pharmacy, supermarket with a barcode scanner shot, kiryana, bakery, clothing, shoes, cosmetics, hardware, auto parts, books & stationery), then offline billing, counters and branches, the owner app on an iPhone (branches and live sales) and the FBR receipt with a real QR code. Example data throughout. The mobile shop part shows desktop 1.9.187 features (owner chose to go live with it).
- Same file names (`public/media/zap-pos-demo.mp4`, `zap-pos-demo-poster.jpg`). Video section text updated (`video` key: title "See ZAP POS for every kind of shop.", description, play note, points, poster alt). Home `VideoObject` in `index.html`: new name, description, upload date, duration PT1M47S; the YouTube `embedUrl` is removed (that upload is the old video).

## 2026-12-17: "View more shop types" on the Business page
- Owner asked for a "View more" option on the Business page (`/industries`, nav "Business") so visitors reach every shop page. The page now shows 10 shop cards and a **View more shop types** button that reveals fast food & takeaway, auto parts shops and stationery & book shops (new cards, pictures from `public/media/shops/`). Hidden cards are still in the HTML for search engines. New page fields `shopsShown`, `shopsMore` (`InfoPage.jsx`, CSS `.ip-shop-more`, `.ip-shops-more`); click label `shop-types-more` in `admin/Analytics.jsx`. Short answer now says thirteen kinds of shop.

## 2026-12-17: Own screens and video on 12 shop pages
- Owner asked for each shop type to show its own screens instead of the billing picture and the home demo. Pages: pharmacy, restaurant, fast food & cafe, supermarket, kiryana, hardware, bakery, clothing, shoes, cosmetics, auto parts, stationery & books.
- Each page gets a counter screen as its picture (`public/media/shops/<slug>.jpg`) and a 33-second video (`<slug>.mp4` + `-poster.jpg`) of four screens with captions and an original upbeat background track (piano, pad, bass, soft drums, bell; made from scratch in `music.py`, each page in its own key; no voice-over). Screens are drawn in the approved app look (desktop `docs/design/home-v2-approved.png`) with example data, and show only what the app does for that business type (`Zap.Core.BusinessTypes`: table map, kitchen tickets, expiry list, batch and expiry on purchases, loose items by kg, sizes and colours, exchanges with credit note and manager PIN, parties and udhaar, labels, analytics). Alt text says "example data".
- New optional page field `video` (merged over the home `video` in `InfoPage.jsx`); `scripts/prerender.mjs` writes that page's own `VideoObject` and drops the home demo's there. Generator: `scripts/shop-media/` (Python, Playwright, OpenCV, ffmpeg; dev-only).

## 2026-12-17 (weekly SEO: toy shops, sizes and colours)
- New shop page `/toy-shop-pos` (Hulm has a toy store page; ZAP POS fits as a retail shop): barcode billing, own price tags, packs, low stock and buying list by vendor before Eid, discount limit and returns with a manager PIN, offline billing. Only features already described on the feature pages.
- New feature page `/size-colour-inventory-software` (from the weekly feature list): how sizes and colours work per desktop 1.9.147 / migration 0036 (Make the list, Make missing barcodes, Tag per size, own price or same price, own stock and warn-at level, size picker, scan a size's tag, up to 200 per product, removed sizes switched off, offline lines without a size flagged not refused).
- Linked from `related` of stationery-bookshop-pos, retail-pos-software-pakistan, clothing-store-pos and low-stock-alert-software, and from the "ZAP POS features" group of `/pos-guides`. Sitemap 116 → 118 addresses.
- Not changed: Hulm comparison (hulmsolutions.com could not be read this run, so nothing was re-checked); "Kitchen notes and add-ons" stay "Coming soon" (desktop 1.9.187 counter still adds items without notes or add-ons). Skipped Hulm topics that don't fit ZAP POS (jewellery, furniture, salons); electronics left out because serial numbers and warranty are built for phones (IMEI) only.
- File: `src/zappos-web/src/content/landing-content.json`.

## 2026-12-17 (mobile shops)
- `/mobile-shop-imei-pos` is now the main mobile-shop page: title "Mobile Shop POS Software in Pakistan (IMEI + Accessories)", new section on the rest of a mobile shop (business type Mobile at setup, supplier ledgers, each IMEI kept once and never sold twice per desktop migration 0050, profit reports, branches, offline), FAQs on the best mobile shop software, duplicate IMEIs and warranties (no separate warranty tracker; the bill keeps IMEI and date). No new URL (an outside audit suggested `/mobile-shop-pos-software`, which would compete with this page). `/mobile-accessories-shop-pos` now links to it first.

## 2026-12-17 (video markup only where the video is)
- Structured-data check of the built pages: every JSON-LD block parses, every FAQ question is visible on its page, review markup only on the home page, home `offers` = Rs 2,499 / Rs 5,499. Found: the demo `VideoObject` was on all 116 pages but the video shows only on the home page and the 18 pages with `showVideo`. `scripts/prerender.mjs` now drops it from the other inner pages (19 pages keep it).

## 2026-12-17 (second SEO audit: fixes)
- Home H1 read "…in Pakistanfor retail shops,pharmacies…" in the page text (rows are separate spans with no space): `Hero.jsx` now puts a real space after each row.
- Every city and shop-type page now links to `/plans` (added to `related` where missing).
- City pages: new FAQ on setup and support. Lahore: setup and support over WhatsApp and phone; other cities: no office there, set up remotely over WhatsApp and phone (owner: support is remote), so no page implies a local office.
- `/best-pos-software-pakistan`: new section "How this comparison was made" (published by ZAP POS, one of the products compared; sources and dates; no ranking; editorial policy link; corrections on WhatsApp).
- Accessibility (Lighthouse mobile, lab): review avatar colours darkened for white initials (a0 #0a6bc9, a2 #15803d, a3 #c2410c, a4 #be185d, a5 #0f766e), review dots are 24 px tap targets with the dot drawn in `::before`, footer note opacity .82, Why badge text 62% colour mix, green figures in the mockups #15803d, mockup search text #64748b. Home accessibility 93 → 96+, Lahore 100; SEO 100; performance about 80–84 (lab, slow 4G, gzip).
- Not changed on purpose: no yearly totals on the price page (owner rule: show only the per-month yearly price); `/pos-software-kya-hai` (Roman Urdu) and `/what-is-pos-software` (English) kept as two pages for two audiences, linked to each other.

## 2026-12-17 (SEO audit actions, part 2)
- `/best-pos-software-pakistan` title now says 2027 (audit's article list: "Best POS Software in Pakistan (2027)"); content unchanged.
- `/zap-pos-customers` turned into a real case study with what exists: Quick ADD's and Hira Akhtar's own Google reviews quoted word for word in a new "In their own words" section, retitled "ZAP POS Customers: Two Cafe Chains and Their Own Words"; "About this page" and the FAQ updated (quotes are public Google reviews; still no sales figures). `updated` 2026-12-17.
- Checked mobile performance: public pages carry their own content snapshot (home 38 KB gzipped HTML), JS about 75 KB gzipped; the 635 KB content chunk is only for admin/account. No change needed.
- Backlink and listing plan for the owner written as a doc (outside the repo).

## 2026-12-17 (SEO audit actions)
Owner asked to carry out an outside SEO audit in full.
- Hero H1 is now the keyword headline "POS software in Pakistan / for retail shops, / pharmacies & restaurants." (`hero.rows`); the description opens with the old slogan and then the audit's supporting text (`hero.description`). Same change in the published Supabase content. Rows may wrap on phones (`.hr-row` white-space normal in the small-screen block, font min(8.4vw, 46px)); laptop size 3.3vw so the longest row fits the column. Right column untouched.
- Four new guides (audit's article list; the other six already existed): `/how-to-calculate-shop-profit` (gross vs net, worked example marked as example figures), `/how-to-manage-multiple-shop-branches`, `/clothing-store-pos-guide` (buying checklist, no claims about other products), `/pharmacy-pos-software-guide`. Each lists only ZAP POS features already described on its feature pages. Linked from `/pos-guides` and from the related lists of their feature pages (pos-sales-reports, expense-tracking-software, dukan-ka-hisab, multi-branch-pos, branch-stock-transfer, pos-for-retail-chains-pakistan, clothing-store-pos, clothing-shoe-exchange-pos, shoe-store-pos, pharmacy-pos, pharmacy-batch-expiry-software). Their CTA text uses the audit's line "See ZAP POS working with your own products." Sitemap 116 addresses.
- Plan picks tracked: a plan button click also records `plan-Dukaan` / `plan-Brand` / `plan-Enterprise` (App.jsx click handler, from `data-plan`), labelled in `admin/Analytics.jsx`; the demo click still counts.
- Checked and already fine: home links to every key landing page, canonical/robots/sitemap/404, images sized with alt text.

## 2026-12-17 (yearly saving label corrected)
- Plans switch said "save up to 15% yearly", but the real yearly saving is 8% on Dukaan (Rs 2,299 vs Rs 2,499) and 5.5% on Brand (Rs 5,199 vs Rs 5,499). `pricing.saveLabel` → "save up to 8% yearly" in `content/landing-content.json` and in the published Supabase content. Found during an outside SEO review; the same check confirmed no old ZAP prices remain (Rs 6,999 / 3,499 / 8,999 now appear only as Mint POS's own prices), canonical tags on all public pages, review markup only on the home page, 112-address sitemap.

## 2026-12-17 (nav: Business)
- Top menu item "Shops" (/industries) renamed "Business" with a new `briefcase` icon (owner request). Files: `content/landing-content.json` (`nav`), `components/Icons.jsx`; the published `nav` in Supabase updated the same way.

## 2026-12-16 (SEO: brand-first comparison titles)
- Search Console (last 28 days) showed people search the other brand's name ("nosh pos", "cisepos", "posloyverse", "oscar pos", "corn pos", "transactflow") and our comparison pages show but get no clicks. The 11 "ZAP POS vs X: Honest Comparison (2026)" titles now lead with the other brand: "X Pakistan: Price, Features & Offline vs ZAP POS"; their descriptions start with the brand too ("X in Pakistan, compared with ZAP POS on …"). `/fbr-pos-id-registration` title now carries "POS Number Kya Hai?" (that query shows it at position 3 to 5). Page text unchanged. File: `content/landing-content.json` (`pages.items[].seoTitle`, `seoDescription`).
- `/pos-software-price-pakistan`: new FAQ "What are card POS machine charges in Pakistan?" for the "pos charges / pos fee / pos machine lowest charges" searches it shows for (bank MDR: SBP PSD circular 1 of 2020 set 1.5% to 2.5%, the 1.5% floor removed March 2023, fuel stations Re 1 per litre until 31 Jan 2027 per SBP PSP&OD circular letter 1 of 2026; ZAP POS takes no cut). `updated` → 2026-12-16.

## 2026-12-16 (white paper in dark mode)
- Receipts, plan receipts and slips are now white in dark mode too (`--paper` dark value #f3eee2 → #ffffff; the dark `brightness()` dimming on `.paper` removed). Owner request. File: `styles.css`.

## 2026-12-16 (reviews: Google look, phone slider)
- Reviews section reworked after Hulm's (owner request): Google "G" pill above the heading with the rating, small G on each avatar, blue tick by each name, green shop tag (`reviews[].tag`: Cafe chain, Cafe, Pharmacy, taken from the reviews' own words; Sohaib Awan none), review in quotes, card footer "Google Review" + "Verified customer", score card "From {n} Google reviews". New JSON fields `reviewsSection.badge`, `sourceLabel`, `verifiedLabel`; `kicker` and `reviews[].business` dropped. Published content updated the same way in Supabase so the tags show live.
- Phones: the reviews slide (swipe row with scroll-snap, dots, auto-advance every 4.5 s while on screen, stops on touch).
- Files: `components/Reviews.jsx`, `styles.css` (`.rv-*`, dark twins, 900 px / small-screen rules), `content/landing-content.json`, `admin/sections.js`.

## 2026-12-16 (day section faster on desktop)
- "A day at your counter" now moves to the next moment every 5 s on desktop (was 7 s); its in-window steps run at 0.7x speed so each moment still finishes (`components/Day.jsx`: `DWELL`, `DESK_BEATS`).

## 2026-12-16 (plans printer rolled back, review cards aligned)
- Plans: the printer and print-out animation are removed at the owner's request; the receipts are back as before (`components/Pricing.jsx`, printer rules removed from `styles.css`).
- Reviews: the three columns now end on one line (`.rv-col` is a flex column and its last card stretches; `.rv-card` keeps its content at the top).

## 2026-12-16 (plans print out, Google-style reviews)
- Plans: each receipt now hangs under a small black thermal printer and prints out of it when the plans first scroll into view (one after another, printer light blinks, "Most picked" stamp lands, buttons fade in). Receipt content unchanged. Without JS or with reduced motion the receipts are simply there. Files: `components/Pricing.jsx` (`rp-printer`, `rp-feed`, IntersectionObserver), `styles.css` (printer and feed rules after `.rp-cta`; stamp moved down 12 px).
- Reviews: sticky notes on a cork board replaced by Google-style cards (initials avatar, name, source, stars, review text) packed in three columns, and a score card with "Based on {n} customer reviews" and a "See us on Google" button to the Business Profile (`reviewsSection.countLabel`, `googleLabel`, `googleUrl`; `note` removed). Click tracked as `reviews-google` (`admin/Analytics.jsx`). Old `.cork`, `.cork-note`, `.rating-stamp` CSS removed (`.note` stays for the extra pages).

## 2026-12-16 (new section: Why ZAP POS, above the plans)
- New section `Why` (`components/Why.jsx`, JSON key `why`, admin tab "Why ZAP POS" in `sections.js`), placed just above Pricing (owner request, modelled on a competitor's "why choose" block but only with claims the site already makes): a checklist of ten reasons (price from Rs 2,299 billed yearly, per shop not per user, free trial no card, free WhatsApp setup help, offline billing, FBR invoice number and QR, unlimited counters on Brand, every branch on the phone, nightly backup with a cloud copy, data on your own PC) and, on the right, a laptop showing a small ZAP POS dashboard and a phone with the owner app on a round hub, with six coloured feature badges (FBR invoicing, Works offline, Many counters, Multi-branch, Owner app, Nightly backup) on a ring. While on screen the badges light up in turn with their spoke, a dot travels the ring, the dashed ring turns slowly, the chart draws and the phone bars grow; nothing moves with reduced motion. Circle on phones too (badge names only).
- CSS: "Why ZAP POS" block before Pricing (sizes in `cqw` inside `.why-orbit`), phone rules in the 900 px block, hover lift in the hover block. Badge colours via `w0`–`w5` (the `n0`… names are taken by the sticky notes and tilt elements).

## 2026-12-16 (SEO: shop-page synonyms, tax calculator answers)
- Shop page titles now carry the other words Pakistani owners search with: "Clothing & Garments Store", "Supermarket & Grocery Store", "Kiryana & General Store", "Restaurant & Cafe", "Bakery & Sweet Shop" (each word was already in the page; "grocery" added to the supermarket description).
- `sales-tax-calculator`: new section "18% sales tax on common amounts" (Rs 100 to Rs 1,00,000, total and tax for each) and two FAQs ("What is 18% of 11,000?", "18% GST kaise nikalte hain?"), because Search Console shows people reaching the page with exact-amount searches.
- Not added: an udhaar/khata page. The desktop app refuses new udhaar bills since migration 0016, so a page selling credit sales would not be true.

## 2026-12-16 (SEO: titles matched to real Search Console searches)
- From Search Console (last 28 days, via Windsor.ai): retitled the pages that already show near the top of page one but get no clicks, so the title matches the words people type. Home: "ZAP POS | POS & Billing Software in Pakistan, Works Offline" (was "Best POS Software…", `index.html` title, og and twitter); `fbr-invoice-verification` "FBR POS Invoice Verification: Check by QR, App or SMS 9966" (40 impressions, position 8.8); `pos-software-price-pakistan` "POS Software Price & Charges in Pakistan 2026 (PKR)" (searches for POS fee/charges at 8 to 9.5); `fbr-pos-id-registration` "FBR POS ID (POS Number): How to Get One, Step by Step" (POS number kya hota hai at 3.7).
- Shortened four titles over 62 characters (`owner-web-portal`, `fast-food-pos`, `pos-for-retail-chains-pakistan`, `pos-automatic-backup-copy`) and two long descriptions, so Google shows them whole.

## 2026-12-16 (loading screen: brand intro)
- The first-visit loading screen is a short brand intro (about 1.1 s): the logo square settles in, the lightning bolt draws itself then fills, a light shine passes over the logo, "ZAP POS" slides out from behind it (loading bar removed, owner request). The old yellow lightning strike and glow are gone. Still once per visit, never with reduced motion. Files: `index.html` (`.splash` markup), `styles.css` (`.splash*` and `splash*` keyframes).

## 2026-12-16 (SEO: six pages, Amanat price fix)
- New pages in `landing-content.json` (`pages.items`, built from the same templates as the earlier city/shop pages): city pages `/pos-software-sahiwal`, `/pos-software-rahim-yar-khan`, `/pos-software-gujrat`, `/pos-software-sheikhupura` (Punjab, PRA); shop page `/fast-food-pos` (takeaway, kitchen tickets, add-ons, riders, cash/card tax; only features the restaurant page already states); buyer's guide `/free-pos-software-pakistan` (what free plans usually leave out; ZAP POS is not free but every plan has a free trial).
- Linked from the footer "POS by city" group, the Shop types page, and the `related` lists of the restaurant, price and best-POS pages.
- Fix: Amanat POS prices are per location (one location per subscription, amanatpos.pk/pricing, read 16 Dec 2026), not per user; corrected on `pos-software-price-pakistan` (three places).
- Build: home + 111 pages, sitemap 112 addresses, no broken internal links.

## 2026-12-16 (Day section: faster on phones)
- On phones the Day window moves on every 4.2 s instead of 7 s, its little animations run about twice as fast, and each screen slides in from the side like a slide, so a new visitor who scrolls quickly still sees all five moments (owner request). Computer unchanged. Reduced motion: still nothing moves on its own. Files: `components/Day.jsx` (`FAST_DWELL`, `FAST_BEATS`, `pane()`), `styles.css` (900 px block + a reduced-motion guard).

## 2026-12-16 (hero: no yellow glow)
- Removed the pale yellow glow at the bottom-left of the hero background (light and dark), owner request. Only the blue glow stays. File: `styles.css` (`.hero` and its dark twin).

## 2026-12-16 (Day section redesign: product window, plays by itself)
- "A day at your counter" rebuilt (owner request: more creative, professional, not on scroll). Old zig-zag timeline replaced by a list of the day's moments plus one realistic ZAP POS window that plays through the day by itself while on screen: open shift with note count, the shop network (main PC with shared stock wired to three counters; the last jacket sells once and the next counter is refused), internet down with bills saved on the PC (on UPS) then syncing, the Sneakers shelf line crossing the reorder level with an alert and two quick fixes (branch transfer, supplier order), Z report and a realistic iPhone showing the owner app's Sales screen (total for all branches, branch list, tab bar). Inside the window, calm demo motion (rows arrive one by one, a cursor clicks Start shift, totals count up, stock flips across counters, the shelf line draws in, status dot pulses). Real objects arrive beside the window at each moment: printed shift slip, the shop's router (internet light red while down), the phone. A 6 AM to midnight ruler marks the time. Refined look: numbered list, sentence-case labels, window framed on a dotted backdrop with an app toolbar (search, F2), and a "Sample figures" note (new field `day.sampleNote`, admin label in `sections.js`; add it in the admin if `day` is already published). Hover a moment to open it (play waits, then continues), click to jump and pause; play/pause button. Section text unchanged.
- Fix: on phones the Counters section's "Master PC" bar was wider than the screen and got cut off; it now fills the card width and wraps its tags (720 px block of `styles.css`).
- Files: `components/Day.jsx` (rewritten), `styles.css` (old `.timeline/.stop*/.dv*` rules with their hover, mobile, dark rules and keyframes `fill/ring/flick/grow` removed; new `.day-head` + `.dw-*` block, 900 px phone rules, dark twins), docs. Claims unchanged: offline billing is for when the internet drops, PC on UPS.

## 2026-12-16 (SEO: four city pages, two shop-type pages)
- New extra pages in `landing-content.json` (`pages.items`): city pages `/pos-software-hyderabad`, `/pos-software-bahawalpur`, `/pos-software-sargodha`, `/pos-software-sukkur` (same layout as the Multan page; Sindh cities name SRB, Punjab cities name PRA; no invented local facts) and shop-type pages `/auto-parts-shop-pos`, `/stationery-bookshop-pos` (same layout as the kiryana page; features only from what ZAP POS has). Why: Search Console shows a 5-day-old site, and the competitor ranks with city and shop-type page families.
- Linked from the footer "POS by city" group, the Shop types page ("POS by city" paragraph and a new "More shop types" paragraph), and the `related` lists of the hardware and kiryana pages. The shop-type pages are not in the Shop types picture grid (it needs a photo for each card).
- Build: home + 105 pages, sitemap 106 addresses. No code changed.

## 2026-12-16 (Outreach: add leads)
- Outreach → Add prospects has a **From your Leads** panel: leads that left an email and are not on the list yet can be added by stage (new, contacted, demo, lost; customers off by default). They become prospects with source `Lead`, so they work with the same templates, send limit, unsubscribe link and rules as everyone else. Pasted emails that are also leads are no longer skipped. Files: `admin/Outreach.jsx`, `admin.css`.

## 2026-12-16 (admin: Outreach, email to prospects)
- New admin page **Outreach** (`admin/Outreach.jsx`): a prospect list (paste or CSV, no duplicates, skips people already in Leads), templates with `{name}` `{shop}` `{city}`, a Send tab (test to yourself, two-step send, 15 a call, day limit 50) and a History tab. Sending is the new edge function `send-outreach` (Resend; needs the secrets `RESEND_API_KEY` and `OUTREACH_FROM`). Schema §27 (applied to Supabase): `outreach_prospects`, `outreach_templates`, `outreach_log`, admin-only RLS; the database refuses a second send of the same template to the same person, any email to an unsubscribed or bounced address, and switching an unsubscribed person back on. Tested with a rollback script and as anon and as a signed-in non-admin. Every email carries an unsubscribe link to the new public page `/unsubscribe/?t=` (a button does the unsubscribe; RPC `outreach_unsubscribe`, flood-limited). Files: `supabase/schema.sql`, `supabase/functions/send-outreach/index.ts`, `src/admin/Outreach.jsx`, `AdminApp.jsx`, `admin.css`, `unsubscribe/index.html`, `src/unsubscribe/*`, `vite.config.js`, `vercel.json` (rewrite, noindex and CSP headers). Not built: finding emails automatically, bounce tracking.

## 2026-12-16 (four new feature pages)
- New extra pages for plan features that had none: `/owner-web-portal` (zappos.pk/account in a browser), `/pos-activity-log-staff-tracking` (who did what, daily control report; says plainly there are no alerts), `/pos-for-retail-chains-pakistan` (4+ branches, Enterprise; central warehouse and custom reports are built per customer), `/pos-setup-onboarding-support` (install steps, WhatsApp and in-app Support, what each plan lists). Only claims already on our own pages and plan cards; no response times, no invented process. Related lists of `pos-mobile-app`, `multi-branch-pos`, `cashier-roles-manager-approval`, `plans`, `branch-stock-transfer` link to them. File: `landing-content.json` (`pages.items`). Sitemap now 100 addresses.

## 2026-12-16 (Mint price fix)
- Fixed a mistake in the new-price change: Mint POS's own price in the "best POS software" table and the pricing-guide price band was wrongly changed to Rs 2,299; both are back to Mint's Rs 2,499 (yearly) / Rs 3,499 (monthly). Only ZAP prices change when ZAP prices change. File: `landing-content.json`.

## 2026-12-16 (save label 15%)
- Owner decision: "save up to 8% yearly" → "save up to 15% yearly". The owner will set the yearly prices to match; until then the real saving on the cards is 8% (Dukaan) and 5.5% (Brand). File: `landing-content.json` and the published content.

## 2026-12-16 (new prices)
- Owner decision: Dukaan monthly Rs 3,499 → **Rs 2,499**, yearly (per month) Rs 2,499 → **Rs 2,299**; Brand monthly Rs 8,999 → **Rs 5,499**, yearly (per month) Rs 6,999 → **Rs 5,199**. `annual` totals are now 27,588 and 62,388 (12 × the yearly per-month price). "Save up to 30% yearly" → **"save up to 8% yearly"** (the real best saving: Dukaan 8%, Brand 5.5%). All ZAP price mentions in `landing-content.json` (64 strings: pages, FAQs, compare tables) and the JSON-LD offers in `index.html` (2499 and 5499) changed to match. Mint POS prices (Rs 2,499 yearly, Rs 3,499 monthly) stay as they are, they are Mint's. Price-band text on the pricing page: Brand now sits in "About Rs 5,000 to 9,000 per branch". Same plan prices saved in the published content (Supabase `site_content`). Enterprise stays custom.

## 2026-12-16 (WhatsApp support on Enterprise)
- Enterprise plan card: new line "WhatsApp support" before "Priority support"; comparison row "Support" for Enterprise now "WhatsApp + priority + account manager". Owner request. Same change saved in the published content. File: `landing-content.json`.

## 2026-12-16 (WhatsApp support on Brand)
- Brand plan card: new line "WhatsApp support"; comparison row "Support" for Brand now "WhatsApp + dedicated + onboarding". Owner request. Same change saved in the published content. File: `landing-content.json`.

## 2026-12-16 (plan lines)
- Plan cards: Dukaan "Nightly backup" → "Daily cloud backup" (the cloud upload exists from ZAP POS 1.9.182) and a new line "FBR invoicing included"; Brand gets "Branch stock transfers" (the app has it). Same changes in the comparison table (new rows "FBR invoicing" and "Branch stock transfers"). Not added on purpose: live stock sync and fraud alerts (not built). The live site reads the published admin content, so the same lines must be saved in Admin → Pricing. File: `landing-content.json`.

## 2026-12-16 (Roman Urdu page links)
- `/pos-software-kya-hai` (target for "pos kya hota hai") now has a footer link ("POS kya hota hai?" in Explore) and one in-text link from seven related guides, and links back to the offline POS guide. File: `landing-content.json`.

## 2026-12-16 (click-rate descriptions)
- Meta descriptions of `sales-tax-calculator` (now shows the answer: Rs 1,00,000 + 18% = Rs 1,18,000) and `fbr-invoice-verification` (the exact SMS steps) rewritten to win more clicks from results that already show our pages. File: `landing-content.json`.

## 2026-12-16 (links inside articles)
- SEO audit follow-up: added 8 short paragraphs of in-text links (2 to 4 each, to the related FBR, verification, calculator, backup and offline-guide pages) inside the articles of `fbr-invoice-verification`, `sales-tax-calculator`, `fbr-invoicing`, `fbr-pos-integration-guide`, `tier-1-retailer-fbr`, `pos-automatic-backup-copy` and `offline-pos-options-pakistan`, so Google sees links in the article text and not only in the menus and lists. File: `landing-content.json`.

## 2026-12-16 (buyer's guide page)
- New page `/offline-pos-options-pakistan` "Offline POS Options in Pakistan: What to Compare (2026)": a checklist of 8 questions to ask any offline POS vendor, with ZAP POS's answers (offline billing, backups incl. the new cloud backup, branches, FBR, owner app, staff control, price) and a "Where ZAP POS may not fit" section. Owner request: it must not name any competitor, so it is a checklist, not a head-to-head. In the sitemap; footer link added later the same day (owner OK); also linked from the `related` lists of `cloud-pos-vs-offline-pos` and `pos-software-price-pakistan`. File: `landing-content.json`.

## 2026-12-16 (cloud backup pages)
- ZAP POS 1.9.182 sends the nightly backup to ZAP's own cloud, so the page `pos-automatic-backup-copy` (same address, so its Google ranking stays) was rewritten: new title "POS Cloud Backup in Pakistan: Automatic Nightly Backup", description, stats, features, 7 FAQs (cloud, who can see it, 30 kept, internet down, second folder, switch, restore), short answer, Urdu text, article. The old "does not upload to ZAP's own cloud" answer is gone. Restore is still "ask us" (no restore screen yet).
- Cloud mention added to the plan comparison (`best-pos-software-pakistan` buying tips), the "where is my data" FAQ, the Mint-style comparison row and the release list. File: `landing-content.json`.

## 2026-12-16 (FBR pages and new features)
- FBR pages now say what ZAP POS 1.9.157 added that touches them (all facts from the desktop CHANGELOG): `fbr-invoicing` gets 4 FAQs (card payments with the card machine, exchanges, business types, sales from the phone); `fbr-pos-integration-guide` gets a card-payment FAQ; `tier-1-retailer-fbr` gets a several-branches FAQ. Their `updated` date is 2026-12-16 (feeds `dateModified` and the FAQ structured data).
- Two titles sharpened from Search Console (12 Dec and 16 Dec exports): `fbr-invoice-verification` (129 impressions, 0.8% click rate) now "How to Verify an FBR POS Invoice: App, QR or SMS 9966"; `sales-tax-calculator` (309 impressions, no clicks) now "Sales Tax Calculator Pakistan 2026: Add or Remove 18% GST".
- Files: `src/content/landing-content.json`. Live content has no `pages` key, so pushing is enough. Build passes; sitemap still 95 addresses.


## 2026-12-15 (feature pages)
- 12 new pages for the 13 features in ZAP POS 1.9.157 (all published releases): `pos-loyalty-points-software`, `delivery-rider-management-pos`, `pharmacy-batch-expiry-software`, `mobile-shop-imei-pos`, `weighing-scale-pos-pakistan`, `pos-accounting-trial-balance`, `pos-buying-list-software`, `pos-api-for-other-software`, `shop-type-setup-pos`, `pos-automatic-backup-copy`, `pos-card-machine-payment`, `clothing-shoe-exchange-pos`. Each has a short answer, features, FAQ and the Urdu summary box. Wording only says what the app does (card machine page says it depends on the bank's gateway).
- Old lines that were no longer true now match the app: mobile accessories FAQ (IMEI), Corn POS and Nosh comparison rows (loyalty, rider cash), TransactFlow pharmacy row and FAQ (batches, salt search). Phone app page gets add product, change price, fix stock, bill a sale, buying list. KOT page explains receipt at the counter and slip at the kitchen. Daily closing FAQ mentions the WhatsApp summary. `zap-pos-facts` lists the new features (feeds `llms.txt`). Related links added from the shop-type and guide pages.
- Files: `src/content/landing-content.json` (94 pages now). The live `site_content` row (id `landing`) has no `pages` key, so the live site reads all extra pages from this JSON file; pushing is enough. Build passes; sitemap has 95 addresses.

## 2026-12-15 (later)
- Google sign-in switched on: `account.googleLogin` is now `true` in `landing-content.json`. Supabase Google provider is enabled and the Redirect URLs (`https://zappos.pk/account/`, `http://127.0.0.1:47321/`, `http://127.0.0.1:47322/`) are saved. Files: `src/content/landing-content.json`.

Newest first. Every change gets an entry (see CLAUDE.md rule 10). Format: date, what changed and why, files touched.

## 2026-12-15: Continue with Google (switched off until Google is set up)
- `account/SignInFlow.jsx`: Log in and Register screens get an "or" line and a **Continue with Google** button (`supabase.auth.signInWithOAuth`, back to `/account/`). It shows only when `account.googleLogin` is `true` in `landing-content.json` (default `false`). Turn it on only after the Google provider is enabled in Supabase (Authentication, Providers) and `https://zappos.pk/account/` is a Redirect URL; otherwise the button would fail.
- A Google sign-in is the same Supabase user as an email one: the shop is linked by the Google email (`link_signup()`), or by licence key (`claim_shop()`).
- New `account` keys: `googleLogin`, `googleButton`, `orText`, `googleFailed`. CSS: `.sf-google`, `.sf-or` in `admin/admin.css`.

## 2026-12-15: Sell from the phone
- `account/PhoneConsole.jsx`: each open shift on the Shifts tab has a **Sell** button. It opens a sheet to search products, set quantities, pick the payment method and an optional discount, then sends a `quick_sale` command to the main PC (same channel as price/stock fixes). The exact total is worked out by the main PC.
- `content/landing-content.json`: new `account.app` keys `sellButton`, `sellTitle`, `removeLine`, `saleAbout`, `saleMethod`, `saleDiscount`, `saleButton`, `saleHelp`.
- Supabase: `my_command` accepts `quick_sale` (desktop repo `cloud/0011_phone_quick_sale.sql`, applied as `phone_quick_sale_0011`). Needs ZAP POS with desktop migration 0052; older main PCs answer "unknown command".

## 2026-12-15 - Phone app: buying list

- Stock tab: a "Buying list" button opens a sheet with every low and out product, grouped by vendor (the usual supplier the owner chose, else where it was last bought; "No vendor chosen" last), with a suggested amount (twice the low-stock level) and a Copy the list button. Needs the main PC on desktop migration 0049 (products carry `supplier`); on older main PCs everything shows under "No vendor chosen".
- Files: `src/account/PhoneConsole.jsx`, `src/content/landing-content.json` (account keys), `docs/ARCHITECTURE.md`.


## 2026-12-15 - Phone app: change a price and fix stock

- Stock tab: tapping a product (online only) opens an Edit sheet. Change the price (`set_price`) or fix the stock: more, fewer, or broken/expired (`adjust_stock`). One change per save; the command id makes a resend harmless.
- Cloud side applied to Supabase as `phone_price_stock_0010` (desktop repo `cloud/0010_phone_price_stock.sql`): `my_command` accepts the two new kinds. The main PC needs desktop migration 0048; an older main PC answers "unknown command".
- Files: `src/account/PhoneConsole.jsx`, `src/content/landing-content.json` (account keys), `docs/ARCHITECTURE.md`.










## 2026-12-14 — Phone app: add a product from the phone
- `account/PhoneConsole.jsx`: Stock tab has an "Add product" button and a sheet (name, price, optional cost, barcode, opening stock). It sends the cloud command `save_product` through `my_command`; the sheet shows the same waiting/done/refused status as shifts, and the product list reloads when the answer comes.
- Texts: `account.owner.app` keys `addProduct`, `addProductButton`, `addProductHelp`, `productName/Price/Cost/Barcode/Stock`, `cmdProductAdded`, `cmdAlreadyAdded`.
- Supabase: migration `phone_products_0009` (same as desktop repo `cloud/0009_phone_products.sql`): `zap_cloud.commands.kind` accepts `save_product`; `my_command` checks name and price.
- The main PC runs it with desktop migration 0041 (ZAP POS release after 1.9.153). Until a shop's main PC has that release, it answers "unknown command" and the sheet shows the refusal. The site copy does not yet claim "add products" (add it after the release ships).

## 2026-12-14: Two new feature pages (discount control, low stock alerts)

- Added `pos-discount-control` (cashier discount limit, manager PIN, price-change limit) and `low-stock-alert-software` (low-stock level per product, category and size/colour; Inventory filters; owner app). Facts checked in the desktop app screens (`SettingsView` Discounts, `MainWindow` F7, `InventoryView`). The low-stock page says plainly there are no SMS or WhatsApp alerts.
- Both added to the `pos-guides` hub; related links added on the staff-roles, inventory and stock-counting pages.
- Files: `src/content/landing-content.json`, this file. No structural change, so ARCHITECTURE.md and CLAUDE.md are unchanged.

## 2026-12-13: SEO audit, titles and descriptions cut to fit
- Audit of the 84 built pages: every page has one H1, a canonical link and a unique title and description; the footer links every page (81 inbound links each, so none is an orphan); sitemap 81 addresses. Only problems: 2 titles over 60 characters and 3 descriptions over 165, which Google cuts off.
- `billing-software-pakistan` title 69 to 51 characters; `pharmacy-pos` 63 to 50; descriptions of `restaurant-pos`, `kitchen-order-ticket-kot` and `fbr-pos-integration-guide` now 155 or less. `updated` 2026-12-13 on all five (sitemap lastmod, so IndexNow submits them). Page text unchanged.
- File: `src/zappos-web/src/content/landing-content.json`

## 2026-12-13: New page (weekly SEO): refunds, returns and credit notes
- `/pos-refund-return-credit-note` (feature page, targets "POS refund", "POS return and credit note"): manager PIN on every refund, own credit note number (branch code, CN, year, running number), a refund can't pass what was sold counting earlier refunds, returned shop products can go back into stock (food does not), bill discount shared across refunded lines, cash refund comes out of the open shift, other methods card/JazzCash/Easypaisa/bank, the original bill is never edited, FBR gets the refund as a return linked to the invoice. Checked against desktop migrations 0004 and 0008 (`refund`), `docs/DATABASE.md` and ARCHITECTURE (FBR kind 3).
- Skipped: a customer credit (udhaar) page, because desktop migration 0016 stops new udhaar bills; the site must not offer it.
- Linked from the footer (ZAP POS group, "Refunds & returns") and from `related` of `cashier-roles-manager-approval`, `daily-cash-closing-shop` and `pos-sales-reports`. Sitemap 80 to 81 addresses.
- File: `src/zappos-web/src/content/landing-content.json`

## 2026-12-13: "not connected to Zappos.com" note and receipt text spacing
Google's AI summary for "zappos.pk" called ZAP POS a "local version of the American shoe retailer", and a result snippet ran words together ("ZAP POSSHOE STORES", "6 → 12sizes"). Added `footer.note` ("ZAP POS is POS software made in Pakistan. It is not connected to Zappos.com."; shown under the footer bar as `.footer-note`; repo JSON and published Supabase `footer`) and the same sentence on the About page; the paper receipt on inner pages now has real spaces between its inline parts (`InfoPage.jsx`). Files: `Sections.jsx`, `InfoPage.jsx`, `styles.css`, `landing-content.json`.

## 2026-12-13: WhatsApp messages ask like Mint POS, with a ref code
Owner showed Mint POS's WhatsApp page ("interested in the Solo plan, can you share more details? · ref MP-…") and asked ours to ask the same way. `demoWhatsApp.message` and `planMessage` now read "Hi, I'm interested in the ZAP POS {plan} plan. Can you share more details? · ref {ref}"; `App.jsx` fills `{ref}` with a random `ZP-XXXXX` code at click time (nothing stored). Repo JSON and the published Supabase `demoWhatsApp`. Files: `App.jsx`, `landing-content.json`, `admin/sections.js`.

## 2026-12-13: coloured icons on the Master PC card
Owner asked for coloured icons on the "Master PC" card in the counters section. "Stock · Prices · Bills" is now three tags with small coloured icon chips (green box, amber tag, pink receipt; `.lan-tags` in `styles.css`). Spacing tuned after the owner saw the tags cramped: 7px gap under the title, tags 13px and vertically centred, more card padding. Files: `components/Counters.jsx`, `styles.css`.

## 2026-12-13: "Shops" tab in the top menu
Owner asked for a navbar tab for the new Shop types page, with a different name. Added `nav` item `{href:"/industries", label:"Shops", icon:"cart"}` after "How it works" (repo JSON and the published Supabase `nav`, since published arrays replace the bundled ones).

## 2026-12-13: "Shop types" page (`/industries`) with 3D shop pictures
Owner liked Hulm's industries page and asked for one with business pictures, drawn in a real 3D look. New page `industries` (hub of the 10 shop-type pages and the 10 city pages; menu "Shop types", footer link "All shop types"). `InfoPage.jsx` has a new `shops` block (`page.shops[{slug,title,text,img,alt,points[]}]`, heading `shopsTitle`; styles `.ip-shop*` at the end of `styles.css`, dark-mode dimming of the pictures, lift on hover only inside the hover block). The ten pictures `public/media/industries/<slug>.webp` are real 3D renders (Blender, Cycles, lit scenes with soft shadows and reflections; 960x600, about 15 to 30 KB each as webp), made outside the repo. Each monitor shows our own ZAP POS billing screen, drawn per shop with that shop's categories and items (Demo Pharmacy: Tablets, Syrups, Care; Demo Hardware: Tools, Paint, Pipes; and so on). They replace flat vector drawings tried first. Files: `landing-content.json` (page item, footer link), `InfoPage.jsx`, `styles.css`, `public/media/industries/*.webp`.

## 2026-12-13: "Easy switch to ZAP POS" tile on the top row
Owner asked for one more card in the empty top-right area. Added `switch.svg` and the tile (`.fc9`, top row, left 284px; repo JSON and published Supabase `hero`, now 9 tiles) from 1101px up and in the scaled phone stage. The sync chip moved down from `top: 88px` to `108px` so the new tile and the chip never meet (tiles only float upward from their resting spot). Sampled all tiles and the chip for 4.5s at 1920, 1440, 1319, 1280, 1101, 720, 600, 390 and 360px: no overlaps, no sideways scroll. Files: `landing-content.json`, `switch.svg`, `styles.css`, `admin/sections.js`, docs.

## 2026-12-13: Printer support tile shown on laptops too
Owner could not see the third lower tile (a laptop or scaled Windows screen is 1101 to 1319px wide, where it was hidden). With the lower tiles now at -126px it no longer meets the Owner app tile, so the hide rule is gone and all eight tiles show at every width from 1101px up and on phones. Sampled 4.5s at 1920, 1440, 1319, 1280, 1200 and 1101px: no overlaps, no sideways scroll. File: `styles.css`.

## 2026-12-13: third lower tile and no tile collisions
Owner asked for one more tile and to be sure tiles never touch while floating. Added "Printer support" (`printer.svg`) as `.fc8` (left 472px under the monitor; hidden on laptops 1101 to 1319px, where it would meet the Owner app tile; also in the published Supabase `hero`, now 8 tiles). The lower tiles moved to `bottom: -126px` (was -112px) so the 9px float of two neighbours (18px) cannot close the gap to the right column; `Hero.jsx` keeps 136px of room below the scaled phone stage. Checked by sampling every tile and the sync chip for 4.5s at 1920, 1440, 1320, 1280, 1101, 600, 390 and 360px: no overlaps. Files: `landing-content.json`, `printer.svg`, `styles.css`, `Hero.jsx`, `admin/sections.js`, docs.

## 2026-12-13: two more hero tiles under the monitor
Owner asked for one or two cards in the empty space right of the receipt. Added "Offline billing" (`offline.svg`) and "Inventory" (`stock.svg`) to `hero.floatCards` (repo JSON and the published Supabase `hero`), drawn in the same style as the other tile pictures in `public/media/features/`. `.fc6`/`.fc7` sit at `bottom: -112px` (left 236px and 354px of the stage) from 1101px and in the scaled phone stage; the tablet row (721 to 1100px) keeps five. Admin label lists the two new picture names. Files: `landing-content.json`, `offline.svg`, `stock.svg`, `styles.css`, `admin/sections.js`, docs.

## 2026-12-13: feature tiles float faster
Owner wanted them floating, but faster and smoother. Back to a bob, now 3.2s (was 6s), 9px, each tile 0.7s apart (`--d` in `Hero.jsx`), with the hover lift kept (`translate`, so it adds to the float). Reduced motion: no float. Files: `Hero.jsx`, `styles.css`, docs.

## 2026-12-13: feature tiles calm and professional
The five hero tiles floated slowly forever (6s bob), which felt slow and unprofessional. Removed the bob (and the unused `--d` delay in `Hero.jsx`); tiles now stay still and, on mouse devices only, lift 4px in .22s with a firmer shadow and a blue edge (`translate` + hover block at the end of `styles.css`). Touch and reduced-motion get no motion. Files: `Hero.jsx`, `styles.css`, docs.

## 2026-12-13: phone hero is the laptop design, scaled; softer light-mode network
Owner wanted the exact laptop hero picture on phones (the cut-down phone monitor and pill/ring tries were rejected). Up to 720px the `.hero-stage` is drawn 620px wide with the laptop layout (two tiles on top, three in a right column, chip on the monitor corner, receipt hanging below, whole POS on the monitor with its side rail) and scaled down with `transform`. `Hero.jsx` sets `--ss` (phone width / 620), centres it and gives back the freed space (plus the receipt's overhang) with margins; `.hero-grid` is `minmax(0, 1fr)` so the wide stage cannot widen the page. The `fit` screen rules and the realistic stand now apply on every width. Light mode network (`HeroWaves.jsx`): strength 0.42 (was 0.8), 40% slower drift, fainter point centres, so it no longer flickers. Files: `Hero.jsx`, `HeroWaves.jsx`, `styles.css`, docs.

## 2026-12-12: glowing network also on phones
Owner noticed phones did not get the network. Removed the `max-width: 720px` hide rule on `.hero-waves`; it now shows on every screen (checked 390px, light and dark, no sideways scroll). Files: `styles.css`, docs.

## 2026-12-12: soft glowing network behind the hero monitor
Owner asked for a rich background like a reference (a glowing point network, soft, with a little glow), only around the monitor. New `HeroWaves.jsx` (canvas, 64 points joined by thin lines, far points larger and blurrier, slow drift, ~30 fps, paused off screen, one still frame with reduced motion) is the first child of `.hero-stage`; `.hero-waves` in `styles.css` fades its edges with a mask and hides it up to 720px (phones unchanged). Colours follow the theme (light, dark). Files: `Hero.jsx`, `HeroWaves.jsx`, `styles.css`, docs.

## 2026-12-12: hero receipt lowered below the screen border
Owner asked to lower the receipt to the border of the screen. From 1101px `.hero-receipt` is `bottom: -122px`, so it hangs from the monitor's bottom border and no longer covers the bill (all five items show). Phones and tablets unchanged. File: `src/styles.css`.

## 2026-12-12: stand has no hard lines
Owner still saw lines on the stand. Removed the two hard ones: the seam where the neck met the foot (the neck now fades into the foot's top colour) and the hard step between the foot's top and its front edge (one smooth gradient). Both themes. File: `src/styles.css`.

## 2026-12-12: stand stripes removed
Owner disliked the vertical stripes on the stand's neck (a "brushed" texture). Removed them in both themes; the neck is now a plain smooth metal gradient like a real stand. File: `src/styles.css`.

## 2026-12-12: smoother stand outline
Owner asked for more smoothness. The stand's neck and foot no longer use straight polygon cuts: both are masked with smooth SVG curves (`--stand-neck`, `--stand-foot` on `.hero-monitor`), so the neck curves out into the foot and the foot has rounded ends. File: `src/styles.css`.

## 2026-12-12: hero stand redrawn as realistic brushed aluminium
Owner pointed at a competitor's realistic stand and asked for a decent one. Replaced the round pedestal: a brushed-metal slab neck that widens into the foot, a flat foot in perspective with a thin darker front edge, and a soft contact shadow (`.hero-monitor::after`); dark-theme twins. 721px and up only. File: `src/styles.css`.

## 2026-12-12: hero monitor gets its own stand
Owner asked for a unique, sensible stand. The hero monitor (desktop and laptop, 721px and up; phones keep the plain stand) now has a round metal pedestal: a cylinder neck on an oval disc with a thickness edge and a small yellow lightning bolt on the disc, with dark-theme twins. CSS only, scoped to `.hero-monitor`. (A receipt-printer foot was tried first and dropped: owner said it made no sense.) File: `src/styles.css`.

## 2026-12-12: "3 branches synced" chip sits on the monitor corner
Owner: the chip floated too far above the monitor. From 1101px it now sits at `top: 88px` of the stage, overlapping the monitor's top-right corner. File: `src/styles.css`.

## 2026-12-12: hero takes less empty space on desktop and laptop
Owner: too much empty space under the hero. Hero bottom padding 110px to 64px; from 1101px the left column has tighter gaps (headline, buttons, app badges, Internet switch, trust line); on laptops (1101-1319px) the three app badges stay on one line, the Internet switch and its note share a row, and the lead text is 16.5px. The hero is now about 860px tall at 1280px instead of about 1020px. Files: `src/styles.css`.

## 2026-12-12: phone sticker removed, hero POS screen shows the whole bill at every width
Owner request: remove the yellow phone number under the monitor and fix the POS screen layout (on laptops the bill was cut off and "Total Rs." wrapped). The hero monitor now draws the POS at a fixed size (`FIT` 540x334) and scales it to the real screen (`Monitor` `fit` prop, `ResizeObserver`, CSS vars `--k --aw --ah`, desktop only; the 720px phone layout is untouched). Spacing inside the screen is a little tighter so it can stay large. The right-hand tiles now hang as far out as the page edge allows (up to clear of the monitor). Removed: `.hero-phone-tag` markup and CSS. Checked 1920/1366/1280/1120/900/390px, light and dark, no sideways scroll. Files: `components/Hero.jsx`, `components/Mockups.jsx`, `styles.css`, `docs/ARCHITECTURE.md`.

## 2026-12-12: hero tiles keep the owner's design on laptops
Owner asked to keep the two-on-top + column-of-three design on PC and laptop (mobile stays as is). From 1101px the hero uses that design; on laptops (1101-1319px) the left column and headline get a little smaller and the stage keeps 118px on the right for the column, so nothing is cut off. The one-row version now only serves the stacked hero (600-1100px). Checked at 1920, 1536, 1280, 1200, 1120px, light and dark, no sideways scroll. Files: `src/styles.css`, `docs/ARCHITECTURE.md`.

## 2026-12-12: hero feature tiles fit every screen and sit at header height
Owner feedback on a 1280px laptop: the tiles sat too low and the right-hand column never showed. Now the five tiles are one fluid row across the top of the hero stage (each a fifth of the stage width, text sizes scale), level with the top of the headline column and just under the header (`.hero-stage` is `align-self: start` from 900px, top padding 124px from 600px). From 1320px the row keeps two tiles and the other three stay in the right-edge column (moved down so the monitor's "Online · synced" label is not covered). Below 1320px the "3 branches synced" chip moves to the bottom-right of the stage; under 600px (phones) the tiles are hidden as before. Checked at 1920, 1366, 1320, 1280, 1180, 820, 700, 600 and 390px: no sideways scroll; light and dark. Files: `src/styles.css`, `docs/ARCHITECTURE.md`. No content change (nothing to republish).

## 2026-12-12: floating feature tiles around the hero monitor
- Owner request (inspired by competitor hero, own artwork): five clean tiles with drawn SVG pictures (`public/media/features/barcode-scan, receipt-qr, owner-app, branches, reports`). Two sit in a row above the monitor; on screens 1320px and wider a column of three (Multi-branch, Daily reports, Owner app at the bottom border) sits at the right edge and the yellow phone tag moves left. Hidden under 900px; no horizontal scroll at 1366/1280/1200. Text is `hero.floatCards` in the JSON and **also published in Supabase `site_content` (hero)**, since published hero content overrides the file.
- Light and dark checked at 1366px. Files: `landing-content.json`, `Hero.jsx`, `styles.css` (`.fcard` block before "Monitor frame"), `admin/sections.js` (label), `public/media/features/*.svg`, `CLAUDE.md` (hero rule), `ARCHITECTURE.md`.

## 2026-12-12: plan cards say what the app does (owner OK)
- Owner agreed. In the published content (Supabase `site_content`, what the live site uses) and in the built-in JSON: Dukaan "Daily cloud backup" → "Nightly backup"; Brand "Real-time inter-branch stock" → "Every branch's stock in the owner app"; Brand "Fraud alerts & access control" → "Manager approvals & activity log"; the same three rows in the plan comparison table; home FAQ "Import your product list from Excel" → "Save your product list from Excel as a CSV file and import it". Why: no cloud backup upload yet, counters don't see other branches' stock live, and no alerts are sent (see the 12 Dec claims check). Enterprise "Central warehouse" and "Custom reports" stay: the owner confirmed (12 Dec) they are delivered for Enterprise customers (built for that customer, not a standard screen in the app), so don't flag them in future checks.
- Files: `src/zappos-web/src/content/landing-content.json`; Supabase `site_content` (id `landing`).

## 2026-12-12: share images for every page
- 29 indexed pages had no `public/og/<slug>.jpg`, so WhatsApp and Facebook previews fell back to the site-wide image: the new feature pages, the guides hub, the editorial policy, the price page, FBR verification / POS ID / Tier-1, several comparisons and cities. Ran `scripts/make-og-images.py` (with Playwright's own Chromium instead of `/usr/bin/google-chrome`) for all 78 pages; 11 existing images changed because their titles changed (11 to 12 Dec). Prerender picks them up by itself.
- Files: `src/zappos-web/public/og/*.jpg`.

## 2026-12-12: claims checked against the counter app's screens
- After the kitchen-notes find, every ZAP POS feature claim was checked against what a person can actually do in the app (src/Zap.Counter.App), not only what the database supports. Fixed in the page text:
  - Owner phone app: it shows sales, stock, products, customers, suppliers, ledgers and purchases, and can only open or close shifts (`cloud/0008` allows just `open_shift`/`close_shift`; `PhoneConsole.jsx` reads only). Removed "add or edit products", "record purchases", "manage products" from `pos-mobile-app` (description, seoDescription, shortAnswer, two features) and the home `ownerApp` card.
  - Kitchen backup station: the database and printing code support one, but no screen sets it (`Dialogs.cs` sends `backupStationId` null when a station is added). `kitchen-order-ticket-kot`, `restaurant-pos`, `pos-hardware`, `zap-pos-vs-nosh`, `zap-pos-vs-foodnerd` now describe what happens: one retry, the ticket waits, the counter shows the station, Reprint kitchen.
  - "Daily cloud backup": the verified backup is nightly on the main PC (last two weeks); cloud upload is a later phase (`real-world-problems.md`). Fixed on `plans`, `pos-software-price-pakistan` (two places, including text added 11 Dec), `zap-pos-vs-cloudpos`, `zap-pos-vs-hulm`.
  - Excel import is CSV: `pos-vs-register-excel`, `what-is-pos-software`, `pos-software-kya-hai` now say "save from Excel as CSV".
- Not changed here, because the live values come from the published admin content (`site_content`): plan card lines "Daily cloud backup", "Real-time inter-branch stock", "Fraud alerts & access control" (Brand), "Central warehouse", "Custom reports" (Enterprise), and the home FAQ "Import your product list from Excel". Owner to decide and edit in Admin → Pricing / FAQ.
- File: `src/zappos-web/src/content/landing-content.json`.

## 2026-12-12: kitchen notes and add-ons shown as "Coming soon"
- Owner: these will be built. Added a feature card "Kitchen notes and add-ons" with `soon: true` (dashed card, yellow "Coming soon" label) to `kitchen-order-ticket-kot` and `restaurant-pos`. When the counter app can enter notes and add-ons, remove `soon` and put the ticket line back ("each item with its quantity, add-ons and note"). Until then no page may describe them as working.
- File: `src/zappos-web/src/content/landing-content.json`.

## 2026-12-12: kitchen ticket page no longer promises item notes or options
- `kitchen-order-ticket-kot` said the ticket shows each item's "options and the waiter's note" and that the waiter adds items "with any options and a note such as \"less spicy\"". The database and the ticket layout support both (`modifiers`, `order_lines.note`, `Zap.Core/Tickets.cs`), but the counter app (1.9.156) never sends either: `MainWindow` calls `AddItemWithIdAsync(order, item, qty)` with no note or modifiers, and there is no screen to pick them. Both lines removed; ADD-ON tickets stay (real). `updated` 2026-12-12. Do not claim item notes, add-ons or modifiers anywhere until the app has a way to enter them.
- File: `src/zappos-web/src/content/landing-content.json`.

## 2026-12-12: editorial policy page
- Hulm has an editorial policy and we did not. New `/editorial-policy` ("How we write"): who writes the pages, features only as the app really has them, no power-cut claim, one set of prices, tax guides name sources and are not tax advice, comparisons from each company's own pages with "not stated", reviews only from paying customers word for word, how to report a mistake (the published email). Every rule is one this repo already follows (CLAUDE.md rules 2, 5b, 1e and the comparison rules). Footer Help group and `pos-guides` related link to it. Sitemap 78 → 79.
- File: `src/zappos-web/src/content/landing-content.json`.

## 2026-12-12: one clear job for each FBR page
- Search Console (Pakistan only, 28 days to 9 Dec): "fbr pos integration" 88.6, "fbr pos invoice" 68.9, "fbr pos invoicing system" 92.7; the two FBR pages were competing for the same words. `fbr-invoicing` is now the product page for "FBR integrated POS software" (the search Hulm targets with /fbr-integrated-pos-pakistan): new seoTitle/description, kicker and H1, short answer opens with "made by a licensed FBR integrator, integration included in the price" (owner confirmed 24 Nov and 11 Dec), new first FAQ on what is included. `fbr-pos-integration-guide` answers "how do I integrate": title shortened to 48 characters, short answer is now the steps in order, new FAQ "Which companies are licensed FBR integrators?" (PRAL, Haball, EY, WebDNAworks from the Circular already cited, plus ZAP POS; check FBR's current list), answering the autocomplete "fbr pos integration vendor list". Both `updated` 2026-12-12. The 9 Dec article additions were not yet in that export.
- File: `src/zappos-web/src/content/landing-content.json`.

## 2026-12-11: shorter titles for 7 pages close to page 1
- Search Console (22 Nov to 9 Dec 2026: 16 clicks, 953 impressions) showed 7 pages at average position 7 to 12 with 30 to 158 impressions and 0 or 1 click, and phone searches clicking far less than desktop (5 of 621 impressions vs 11 of 329). New seoTitle (all 55 characters or less, the search words first, so they show whole on phones) and seoDescription for `sales-tax-calculator`, `fbr-invoice-verification`, `pos-software-kya-hai`, `pos-software-price-pakistan`, `zap-pos-vs-loyverse` ("posloyverse" 40 impressions), `zap-pos-vs-square` ("is square available in pakistan"), `fbr-pos-id-registration`. Page text unchanged. Compare clicks with a fresh export in 3 to 4 weeks.
- File: `src/zappos-web/src/content/landing-content.json`.

## 2026-12-11: ZAP POS vs Hulm POS rewritten
- Owner asked for a page that goes after Hulm POS. `zap-pos-vs-hulm` had a 75-word article and an out-of-date trial (14 days; Hulm's home page now says 90 days, kept as "confirm with Hulm"). New seoTitle/description, rows for free trial and where data lives, 4 article sections (per user vs per shop, cloud vs installed, trial length honestly, who should pick which), Roman Urdu, 6 FAQs, more links. Only Hulm's own published facts; no yearly totals.
- Files: `src/zappos-web/src/content/landing-content.json` (pages).

## 2026-12-10: POS price guide targets "pos charges / pos fee / pos software price"
- `pos-software-price-pakistan` (position 27.5 for "pos software price in pakistan"; also "pos charges in pakistan", "pos fee"): new title "POS Software Price & Charges...", new section separating software price, FBR's Rs 1 service fee and bank card-machine commission, a Roman Urdu compare section, 2 FAQs, link from the Nosh line to the Nosh comparison.
- Files: `src/zappos-web/src/content/landing-content.json` (pages).

## 2026-12-11: no setup fee, FBR included (owner confirmed)
- Owner confirmed: ZAP POS charges no setup fee and FBR integration is included in the price. Added to `pos-software-price-pakistan` (hero receipt "Rs 0 setup fee", short answer, the onboarding and FBR lines of "Hidden costs to ask about", the two FAQs) and to the Price row of `zap-pos-vs-hulm`. FBR's own Rs 1 service fee per bill is still named as separate.
- File: `src/zappos-web/src/content/landing-content.json`.

## 2026-12-11: price page shows our prices up front
- Owner pointed at Mint POS's price guide (own price in the first box, a price ladder with its plan on the "best value" step, each hidden cost answered by its own product). Same ideas on `pos-software-price-pakistan`, honestly: hero receipt with Dukaan Rs 2,499 / Brand Rs 6,999 per branch (billed yearly, monthly prices beside them), unlimited counters on Brand, 7-day trial; ZAP prices added to the short answer; the plan cards (`showPricing`); four price-range cards built only from the published prices already on the page (read 4 Dec); "Why the cheapest price is often not the cheapest" became "Hidden costs to ask about", each published charge (per user, per terminal, per branch, onboarding, FBR, backup, dollar prices, hardware) with ZAP POS's answer where we know it. No ZAP claim on setup or FBR fees (not confirmed). Not copied: Mint's unverified "90% of shops" and estimated competitor prices. `updated` 2026-12-11.
- File: `src/zappos-web/src/content/landing-content.json`.

## 2026-12-11: purchases, expenses and reports pages, plus a guides hub
- Owner: Hulm has a page per module (purchase orders, vendors, reporting) and a blog hub; we had neither. Three feature pages, every claim checked in the desktop repo: `/purchase-management-software` (supplier bills, stock and cost update, line expiry kept with the bill, new sale price with the 50% limit sending big jumps to Inventory, supplier books, void not delete; migrations 0011, 0012, 0029, 0039, `PurchasesView`, `LedgerView`), `/expense-tracking-software` (categories, receipt photo, monthly repeats once per month, payroll on the employee's book, drawer cash counted in the shift, void restores an open shift; 0012, 0015, 0018, `ExpensesView`, `BackOffice.ExpenseCategoriesAsync`), `/pos-sales-reports` (analytics with cost stamped per sale line, gross and net profit, best sellers, category, payment method, bills per hour, shift reports, sales list filters and Excel export, hide costs and insights lock; 0013, 0017, 0025, 0028, 0029, 0037, `AnalyticsView`, `SalesView`). Suppliers share the purchases page because every supplier bill posts to the supplier's book. No udhaar/customer-credit claims.
- `/pos-guides` ("All guides"): every guide grouped (FBR and tax, choosing a POS, running the shop, features, Roman Urdu, comparisons), each line built from that page's own menu name and short answer, so nothing new is claimed. Linked first in the footer's Guides group and from `best-pos-software-pakistan` and `what-is-pos-software`.
- Linked from: `inventory-software-pakistan`, `how-to-count-stock-in-a-shop` (purchases), `daily-cash-closing-shop`, `dukan-ka-hisab-kaise-rakhein` (expenses), `pos-mobile-app`, `multi-branch-pos` (reports). Footer ZAP POS group gets the three pages. Sitemap 74 → 78.
- File: `src/zappos-web/src/content/landing-content.json`.

## 2026-12-11: demo video on shop-type pages
- Owner: Hulm's retail page shows its software running (hero video, 8-screen slider, YouTube walkthrough); ours showed no real screens. New page switch `showVideo` puts the same one-minute demo as the home page (real ZAP POS screens; the mp4 downloads only when played, so pages stay light) after the features. On for 13 pages: retail, pharmacy, restaurant, supermarket, kiryana, bakery, clothing, shoe, cosmetics, mobile accessories, hardware, billing software and `zap-pos-vs-hulm`. The site-wide VideoObject now also matches what these pages show. Checked at 1366px and 390px, no sideways scroll.
- Next (needs the owner): real screenshots of more screens for a screens slider; the one screenshot we have is a crop of the demo with food items.
- Files: `src/components/InfoPage.jsx`, `src/App.jsx`, `src/admin/sections.js` (label), `src/content/landing-content.json`, `docs/ARCHITECTURE.md`.

## 2026-12-11: Hulm page aims at "Hulm POS alternative", trial facts fixed
- Owner: win the searches where shops compare with Hulm POS. `zap-pos-vs-hulm` gets seoTitle "Hulm POS Alternative: ZAP POS vs Hulm, Price and Offline", a new description and a first FAQ "What is a good alternative to Hulm POS in Pakistan?" (only real ZAP POS features). Hulm's trial is now 90 days everywhere (its home page, read again 11 Dec, stored copy of 10 Dec); the old "14-day" in the short answer and on `best-pos-software-pakistan` is gone. ZAP POS trial stays 7 days (owner confirmed). Nothing negative or unconfirmed is said about Hulm.
- Linked from 4 more pages: `pos-software-price-pakistan`, `cloud-pos-vs-offline-pos`, `retail-pos-software-pakistan`, `pos-software-karachi` (Hulm is Karachi-based and has a Karachi page).
- File: `src/zappos-web/src/content/landing-content.json`.

## 2026-12-11: review markup on the home page only
- The home page's JSON-LD (with the four customer reviews and the 5-star `aggregateRating`) was copied into every inner page, but the reviews are shown only on the home page. Google wants review markup only where visitors can read the reviews. The pre-render now gives inner pages the same block with `aggregateRating` and `review` removed; Organization, WebSite, SoftwareApplication (with prices) and VideoObject stay, and each page's own WebPage/BreadcrumbList/Article/FAQPage is unchanged. Checked after build: home has the reviews, 0 of 73 inner pages do.
- Files: `src/zappos-web/scripts/prerender.mjs`, `docs/ARCHITECTURE.md` (§7 SEO: the old "no prices, ratings or reviews" line was out of date), `CLAUDE.md`.

## 2026-12-10: Two new pages (weekly SEO): table map and staff roles & approvals
- `/restaurant-table-management` (feature page, targets "restaurant table management" / table map POS): green free / amber busy tables with order number and counter, one open bill per table, unpaid bills never cancelled by leaving the screen, takeaway and delivery, kitchen ADD-ON tickets, what happens when the internet or the main PC is off (a table bill opened on the main PC waits for it). Checked against desktop `Dialogs.cs` (TableMap, Add table), `MainWindow.xaml.cs` (NewDineIn_Click), migrations 0001 (`orders_one_open_per_table`), 0005 (`table_conflicts`) and ARCHITECTURE. No floor-plan drawing, bill split or table move claimed (the app has none)
- `/cashier-roles-manager-approval` (feature page, targets "POS user roles" / manager approval): owner, manager, cashier, waiter with own 4-digit PIN (0035); manager PIN for refunds, discounts above the owner's limit (default 5%), voids/cancels after the kitchen, pay-outs, price changes over 50%, shift difference over the limit (default Rs 500); approvals made by the main PC, once, 2-minute expiry; manager PINs never cached; daily control report; hide costs / earnings (0028, 0029). Checked against migrations 0001, 0002, 0004, 0024, 0035, SECURITY.md, real-world-problems.md and `SettingsView.cs`
- Skipped from the topic list: sizes and colours (already covered in depth by `clothing-store-pos` and `shoe-store-pos`); restaurant tax (PRA/SRB/KPRA) settings, because current Sindh and KP restaurant rates could not be confirmed from an official page this run (news reports conflict on Sindh's card rate); Punjab is already on `restaurant-pos`
- Linked from: `restaurant-pos`, `kitchen-order-ticket-kot` (table map), `daily-cash-closing-shop`, `multi-counter-pos` (roles); footer ZAP POS group gets "Table map" and "Staff roles & approvals". Sitemap 72 → 74
- File: `src/zappos-web/src/content/landing-content.json`

## 2026-12-09: billing-software-pakistan gets an article
- Page had features and 4 FAQs but no article. Added 5 sections (what billing software does, what to check, FBR, by shop type, Roman Urdu), 3 FAQs, new seoTitle. Links to POS kya hai, offline billing, FBR pages, shop-type pages and plans. Facts only from existing site text (no competitor prices).
- Files: `src/zappos-web/src/content/landing-content.json` (pages).

## 2026-12-09: FBR invoicing page gets an article and a new title
- `fbr-invoicing` (target "fbr pos invoice" and "fbr pos invoicing system", positions 68 and below) had only features and FAQs. Added a 3-section article (what an FBR POS invoice is, how it works in ZAP POS, offline bills with Rule 150XC) linking to the verification, integration, POS ID and offline pages. New seoTitle and seoDescription. Facts from the page's own text and the integration guide.
- Files: `src/content/landing-content.json` (pages).

## 2026-12-09: FBR invoice verification page strengthened
- `fbr-invoice-verification` (ranks about 7 for "fbr pos invoice verification"): new sections "Why a brand-new invoice can show as unverified" (offline invoices uploaded within 24 hours, rule 150XC) and a Roman Urdu how-to, 2 new FAQs, link to the POS ID page, updated date. Facts only from the page's existing sources.
- Files: `src/content/landing-content.json` (pages).

## 2026-12-09: yearly totals removed from page text
- Owner: yearly totals (Rs 29,988 / Rs 83,988 a year) looked bad. Page text on /plans, comparison tables, FAQs and articles now says "Rs 2,499 a month billed yearly" and "Rs 6,999 a month per branch billed yearly" (monthly Rs 3,499 / Rs 8,999 unchanged). The plan cards already hid the totals.
- Files: `src/content/landing-content.json` (pages). JSON-LD offers unchanged (they never held yearly totals).

## 2026-12-09: Loyverse title, "POS kya hota hai" page strengthened
- Search Console: "posloyverse" had 31 impressions at position 10 and no clicks. `zap-pos-vs-loyverse` now has title "Loyverse POS vs ZAP POS in Pakistan: FBR, Offline, Price" and a description that names both products and what is compared (the page text is unchanged)
- `pos-software-kya-hai` (about 370 words) grew to about 900: "POS ke teen matlab: software, machine aur FBR number" (answers "pos number kya hota hai"), a worked bill example, which shops need POS (links to kiryana, restaurant, pharmacy, retail pages and the FBR guide), "5 sawal before you buy". Three new FAQs first (POS ka matlab, POS machine vs software, POS number). Related links added. `updated` 2026-12-09. Correction noted: this page already existed; an earlier reply wrongly said there was none

## 2026-12-09: FBR POS integration guide strengthened
- Search Console showed "fbr pos integration" at position 88.6 and "fbr pos invoice" at 68.6, so `fbr-pos-integration-guide` was the weak spot of the FBR group. Added three article sections: "How FBR POS integration works, step by step" (7 steps; Circular No. 1 of 2025 names PRAL, Haball, EY, WebDNAworks and says to choose an integrator on the digital invoicing portal; signboard rule 150R), "What does integration cost?" (PRAL free under rule 150XF, others may charge), "What if the internet goes down?" (rule 150XC: offline invoices marked and uploaded within 24 hours of restoration; PC needs a UPS). Four new FAQs (how to integrate, is it free, what is an FBR POS invoice, internet down), new seoTitle/description/shortAnswer, `updated` 2026-12-09, Circular and Rule 150XC added to the sources paragraph. Facts from Dawn (Circular, April 2025) and KPMG's brief on the integration rules. No penalty amounts or deadlines added (not confirmed)

## 2026-12-08: floating WhatsApp button blinks
- `.wa-float` now blinks (owner request): every 2 s a green ring spreads out from the button and fades while the button brightens a little (`waBlink`, CSS only, in `styles.css` before `.wa-float-label`). Off for `prefers-reduced-motion`. Hover label and position unchanged

## 2026-12-08: hero kicker text
- Hero kicker (the small pill above the headline) changed from "Made for shops in Pakistan" to "Offline-first POS for Pakistan", then (owner request, same day) to "Built for clothing brands, cafes & shops across Pakistan", then (owner: it must cover all businesses) to "Built for every kind of business in Pakistan". Deliberately "Built for", not "Used by": switch to "Used by" only when the owner confirms paying customers of those types (`hero.kicker` in `landing-content.json`; owner request). If the live site still shows the old text, the old value is published in Supabase `site_content`: change it in Admin → Hero

## 2026-12-08: opening loader on the website
- A short opening loader like the owner app's: the ZAP logo pops in, a yellow bolt strikes, the logo glows, "ZAP POS" under it (about 1.2 s, then fades). Markup is in `index.html` before `#root` (so every prerendered page has it; `aria-hidden`), styles `.splash*` in `styles.css` (before the hardware stickers block). CSS only: it fades itself out (`splashOut`, `visibility: hidden`), so it can't get stuck and the page text stays in the HTML for Google. Once per visit: the inline head script sets `sessionStorage 'zap-splash'` and adds `no-splash` to `<html>` on later pages. Hidden with `prefers-reduced-motion`. Not on `/admin/`, `/account/`, `/invoice/` (own html); the 404 page is built from the same template, so it has it too

## 2026-12-07: counters demo shows a jeans picture
- The three counter cards (`Counters.jsx`) now show a coloured jeans picture (`public/media/products/denim-jeans.svg`, drawn, not a photo) instead of the white jeans icon on a blue square. `.till-thumb` is an `<img>` now; its old gradient and the dark-mode twin were removed. The `jeans` icon stays (used on a page's feature list)

## 2026-12-07: hero bill shows product pictures
- The Active Bill rows in the hero monitor (`PosBillingScreen`, `Mockups.jsx`) now show a small coloured picture per product instead of the blue placeholder square: `public/media/products/{denim-jacket,cotton-shirt,leather-shoes,sports-cap,summer-kurta}.svg` (drawn illustrations, not photos; swap in real shop photos when the owner sends them). `lines[].img` names the file; `.bill-thumb` is now an `<img>` (`object-fit: cover`). Nothing else in the locked hero scene changed

## 2026-12-07: Two new pages (weekly SEO): inventory software guide and kitchen tickets (KOT)
- `/inventory-software-pakistan` (guide, targets "inventory software for small business in Pakistan"): what the software must do, needs of Pakistani shops (cartons and pieces, expiry, sizes and colours, wholesale/lowest/bulk price, day's cost on each line, hide costs), questions to ask before buying, a one-week start plan, Dukaan price. Every ZAP POS claim checked against the desktop repo docs (migrations 0010, 0012, 0020, 0026, 0029, 0030, 0031, 0036, 0037, 0038). No udhaar claim
- `/kitchen-order-ticket-kot` (feature page, targets "KOT printing" / kitchen order tickets): one ticket per station with only its items, what the ticket shows, ADD-ON tickets, retry then backup station then waiting queue and Reprint kitchen, printing when the main PC is off (counter numbers like C2-07), manager PIN + reason for removing cooked items. Checked against `Zap.Core/Tickets.cs`, `Zap.Counter.Core/Printing.cs` and the desktop docs (no cancel/reprint kitchen-ticket header is claimed, since the app does not print one)
- Skipped from the topic list as already covered: FBR POS ID (`fbr-pos-id-registration`), retail POS (`retail-pos-software-pakistan`), offline POS for PC (`offline-billing` + `download`)
- Linked from: `how-to-count-stock-in-a-shop`, `kiryana-store-pos` (inventory), `restaurant-pos`, `pos-hardware` (KOT); footer: Guides gets "Inventory software", ZAP POS gets "Kitchen tickets (KOT)". Sitemap 70 → 72
- File: `src/zappos-web/src/content/landing-content.json`
## 2026-12-07: counters demo, phone chain animation
- Phone only (the stacked layout): a dashed line now links the Master PC to the three counters (`.lan-row::before`, dashes always flowing). On "Sell one" a packet (`.spine-pulse.up`) runs from the sold counter up to the master, then another (`.spine-pulse.down`) runs down; the other counters' "Synced" stock number ticks in after .9 s (`animation-delay` + backwards fill). Gaps between counters 14px to 30px. Dark twin of the line; none of it plays with reduced motion. Desktop wires unchanged. Files: `components/Counters.jsx`, `styles.css`

## 2026-12-07: restaurant-pos gets a real article
- `restaurant-pos` was a 200-word feature page and not yet indexed. Added five sections: Punjab restaurant tax from 1 July 2026 (8% for card, wallet and QR; 16% for cash and other methods, PRA confirmed; worked example on a Rs 10,000 bill), why the payment method comes first, FBR's integrated-restaurant count (1,212 restaurants, 1,908 branches up to 31 Oct 2026), kitchen flow, offline billing. Two new FAQs, new description, `updated` 2026-12-07. Not tax advice line kept; no claim about which authority a restaurant reports to
- Left alone on purpose: `billing-software-pakistan` and `retail-pos-software-pakistan` (same size as shop-type pages that were already indexed; broad searches; check again on 10 Dec)

## 2026-12-07: FBR pages strengthened (from Search Console searches)
- Reason: first real searches were "fbr pos invoice verification", "pos number kya hota hai", "fbr pos integration"; the verification and POS ID pages were not indexed yet. Facts checked against FBR's own POS pages the same day
- `fbr-invoice-verification`: title now "FBR POS Invoice Verification: Tax Asaan App and SMS 9966"; exact SMS format (INV, CNIC, FBR invoice number to 9966, with a made-up example number); new section on verified/unverified (FBR does not say more, so the page says so); new FAQs (unverified, roman Urdu how-to)
- `fbr-pos-id-registration`: new first section "POS ID, POS number, NTN, STRN: what is the difference?" with roman Urdu; two new FAQs (POS number kya hota hai, POS ID vs FBR invoice number)
- `tier-1-retailer-fbr`: new section with FBR's integrated-retailer table up to 31 Oct 2026 (14,078 integrations, 38,259 branches; Tier-1 12,302; textile and leather 564; restaurants 1,212); links to restaurant-pos
- `updated` set to 2026-12-07 on the three pages (sitemap lastmod, so IndexNow sends them). File: `content/landing-content.json`

## 2026-12-07: "Every branch, in your pocket" section (owner app on a phone)
- New home-page section after the counter demo: text and three points on the left, the owner app's real Home screen on a phone on the right (greeting, Cash drawers / Open shift, four tiles, last-7-days bars with today in yellow, recent bills, bottom tab bar). Owner asked for a section like a competitor's portal section, in our own theme and with the real ZAP screen. Words and design are ours, not copied
- All figures on the phone are example data (`ownerApp.phone` in the content file); the page says it in the picture's description. Text only claims what the app does today (sales by branch, 7 days, bills, stock, open/close shifts, same login, add to home screen). No claim about plans (the competitor says "free with every licence"; we do not)
- Scroll animation (owner request): the cards rise in one by one when the phone comes into view, the bars grow, the tab pill sweeps in, and the phone's screen glides up as the page scrolls (a third example bill appears). Calm, off with reduced motion, finished screen in the HTML without JS
- Phone redrawn as an iPhone (owner request): thin black bezel with a steel edge, Dynamic Island, status bar (9:41, signal, wifi, battery), side buttons, home bar, iPhone screen ratio (9:19.5). Width follows the window height (252 to 308 px) so the whole phone fits a small laptop; the screen glide shows the rest of the bills. Our own drawing, no Apple logo
- Owner: the screen must stay still, animation only on entering view. Removed the scroll glide; the entrance (cards rise, bars grow, tab pill) plays once. Phone is a fixed 300 px wide and scales as a whole with `zoom` on short screens (90/85/75 % at heights 860/780/700) instead of getting narrower, which had cut the tiles off at the right on a 1520x780 screen
- Everything inside the phone now lines up on one 16 px side margin (header, status bar, cards, tab bar), 12 px inside cards and tiles; the screen glide is 40 px so it never hides the greeting
- Gap above the section cut from 120 px to 24 px (the counter demo already has 120 px under it); `.oa-sec` in `styles.css`
- Button opens the owner app (`links.portal`), tracked as `owner-app` ("Opened the owner app" in Analytics). Light and dark checked at 1366 and 390 px, no sideways scroll
- Files: `components/OwnerApp.jsx` (new), `App.jsx`, `content/landing-content.json` (`ownerApp`), `styles.css` (`.oa-*` block + dark twins), `admin/sections.js` (new "Owner app" tab), `admin/Analytics.jsx`, `docs/ARCHITECTURE.md`

## 2026-12-07: Best POS page shows ZAP POS's yearly price (owner correction)
- The "Best for" table and the ZAP POS section showed ZAP POS at the monthly price (Rs 3,499) next to Mint POS's yearly price (Rs 2,499), which made ZAP look dearer. Owner: ZAP's price is shown yearly. Now ZAP POS reads Rs 2,499 a month billed yearly (Rs 29,988 a year, Rs 3,499 if paid monthly); Brand Rs 6,999 a month per branch billed yearly (Rs 83,988 a year, Rs 8,999 monthly).
- Mint POS's entry re-read on mintpos.pk (7 December 2026): Solo Rs 2,499 yearly / Rs 3,499 monthly; Zanjeer Rs 6,999 yearly / Rs 8,999 monthly per branch; Enterprise on quote. Table column is now "Starts at (yearly billing where the company offers it)".
- Same fix on every other page (owner: "yes"): 46 texts across the 16 comparison pages, the city pages, billing/retail pages, price guide, customers and `plans` page now lead with the yearly price (Dukaan Rs 29,988 a year = Rs 2,499 a month billed yearly; Brand Rs 83,988 a year per branch = Rs 6,999 a month) and keep the monthly price (Rs 3,499 / Rs 8,999) only as "if paid monthly". The two stat tiles read "Rs 2,499 a month, billed yearly, 1 counter". Not touched on purpose: the pricing section's monthly/yearly toggle and the structured-data offers.
- Files: `src/zappos-web/src/content/landing-content.json` (`best-pos-software-pakistan`). `updated` 2026-12-07.

## 2026-12-06: "Best POS software in Pakistan" page gets HisaabPOS and a "Best for" table
- Why: when the owner asked ChatGPT "best POS in Pakistan", it gave a short two-column table ("POS software" / "Best for") built from other companies' own "Top 10" pages, and HisaabPOS (the most-cited one) was missing from our list of 16. AI tools copy that table shape.
- The page now covers 17 systems: a new HisaabPOS section (its own public facts, read 6 December 2026: web, Android and Windows apps, offline counter, FBR Digital Invoicing and FBR POS Integration, plans Rs 1,000 to 20,000 a month, 1-month trial) and a "Best for, at a glance" table (all 17, with where each starts) using the page's existing `compare` block (two columns: "Best for", "Starts at"; shows above the article). Every cell repeats a fact already written in that system's section below it. No page for "ZAP POS vs HisaabPOS" exists yet (the section says so).
- Counts changed from 16 to 17 in `seoTitle`, `seoDescription` and the section heading; `updated` is 2026-12-06 (sitemap lastmod, so the IndexNow workflow submits it).
- Files: `src/zappos-web/src/content/landing-content.json` (`pages.items` -> `best-pos-software-pakistan`).

## 2026-12-06: Computers get a QR code for the phone app
- On a computer, the home page's "Owner app for Android / iPhone" buttons (`/account/?install=android|iphone`) now open a "Get ZAP POS on your Android phone / iPhone" screen: a QR code that opens the same page on the phone, three steps (scan, it opens in Chrome / Safari, Install app / Add to Home Screen), the plain address, and "Log in on this computer instead". Before, they landed on the log-in screen with a small note. Phones still get the install card under the log-in.
- Files: `src/account/SignInFlow.jsx` (`getApp` screen), `src/account/AccountApp.jsx`, `public/account/qr-android.svg`, `public/account/qr-iphone.svg` (new, made with Python `qrcode`; they encode `https://zappos.pk/account/?install=…`), `src/admin/admin.css`, `src/content/landing-content.json` (`account.getApp`).

## 2026-12-06: Owner app sign-in fits any computer screen
- On wide screens the sign-in is now exactly one screen high (no page scroll): the picture takes the rest of the left column and scales to fit it (`Scene` measures its box with a ResizeObserver, up to 1.35x), so the monitor and receipt are never cut off; the right side scrolls by itself if its content is taller (e.g. with the install note). Heading size follows the window. Checked at 1903x880, 1366x657, 1280x560 and 390x844.
- Files: `src/account/SignInFlow.jsx`, `src/admin/admin.css`.

## 2026-12-06: Owner app installs on phones in "Desktop site" mode
- A phone browser set to "Desktop site" calls itself a computer, so `/account/` hid the install (no manifest) and showed "use your phone". `isPhone()` now also counts a touch-only screen (coarse pointer, no mouse/touchpad, phone- or tablet-sized side) as a phone; touch laptops still count as computers because they have a touchpad.
- Files: `src/account/ownerData.js`.

## 2026-12-06: /account always opens inside the installed owner app
- `zappos.pk/account` (no slash) now redirects to `/account/`. The installed app's scope is `/account/`, so the old address opened outside it and Android showed a browser bar on top (title, share, menu), making the app look like a website.
- Files: `vercel.json` (`redirects`; the `/account` rewrite is gone).

## 2026-12-06: Lightning on the website (owner-approved)
- The thunder look from the owner app, kept light for the public site (no intro, nothing waits for it, background only): each time the home page loads (refresh included, owner request) one big white forked bolt with a blue glow strikes down on the right, behind the POS scene, flickers and fades; on phones (720px and narrower) a thin one lands on the N of "Pakistan" in the hero kicker. The final section's bolt is struck by lightning with a yellow flash when tapped (still tap only, never hover), then spins; pressing a main button (`.btn-primary`, `.btn-glass`) sends a bolt-shaped flash across it. Off with reduce-motion; white bolt in both themes (owner request). The hero layout and scene are unchanged.
- Files: `src/components/Hero.jsx` (bolts), `src/components/Sections.jsx` (`Strike`, FinalCta), `src/lib/zapPress.js` (new), `src/main.jsx`, `src/styles.css` ("Lightning" block before the hover block).

## 2026-12-06: Owner app opening and sign-in redesign (thunder intro)
- `/account/` now opens with a lightning strike that turns into the ZAP logo (once per app open), then a welcome screen with the real billing screen on a counter, and Log in / Register screens that slide in; while signing in, the form blurs and a small bolt strikes the logo. Same Supabase sign-in, sign-up and reset as before; Register adds a confirm-password field and no longer asks for the city; "Failed to fetch" now reads as a plain no-internet message. Design approved by the owner on the "ZAP POS sign-in screens preview" canvas. Light and dark, phone and wide screens, reduce-motion respected.
- Old `Auth` form and its unused texts (`loginTab`, `signupTab`, `loginTitle`, `loginText`, `signupTitle`, `signupText`, `nameLabel`, `shopLabel`, `cityLabel`, `phonePlaceholder`) removed.
- Files: `src/account/SignInFlow.jsx` (new), `src/account/bolts.js` (new), `src/account/AccountApp.jsx`, `src/admin/admin.css`, `src/content/landing-content.json`, `docs/ARCHITECTURE.md`.

## 2026-12-06: IndexNow for Bing
- New GitHub workflow `.github/workflows/indexnow.yml` sends new or updated pages (sitemap `<lastmod>` today or yesterday, PKT) to IndexNow 3 minutes after each site push, and every page when run by hand with "all". Key file `public/bb26471c6824bcb785ba543a29dd6ba1.txt`. Bing Webmaster Tools set up by importing from Search Console.
- Files: `.github/workflows/indexnow.yml`, `src/zappos-web/public/bb26471c6824bcb785ba543a29dd6ba1.txt`, `docs/ARCHITECTURE.md`.

## 2026-12-06: Demo video structured data
- Home page JSON-LD gets a `VideoObject` for the 1-minute Urdu demo (the self-hosted `/media/zap-pos-demo.mp4` with its poster, 67 s, Urdu) with `embedUrl` pointing to the same video on the YouTube channel (youtu.be/euYGEfZiNrk), so Google can show it as a video result for the site.
- Files: `index.html`.

## 2026-12-06: YouTube channel linked
- New YouTube channel `@zappos-PK` (business account): added to the Organization `sameAs` in `index.html`, to `links.social.youtube` (default JSON and the published Supabase content), and as a footer icon (`youtube` in `Icons.jsx`, footer `socials` list in `Sections.jsx`). The published `links.social.facebook` was still `#`; it now holds the real page address, the same as `sameAs`.
- Files: `index.html`, `content/landing-content.json`, `components/Icons.jsx`, `components/Sections.jsx`.

## 2026-12-06: Demo video now has a Pakistani Urdu voiceover
- `public/media/zap-pos-demo.mp4` replaced with the voiced version of the same 1-minute demo: Pakistani Urdu male voice (Microsoft Edge voice via TTSMaker), the same burned-in Roman Urdu captions, music ducked under the voice, and a 5-second end card (logo, "Free demo book karein", WhatsApp 0339 0035603, zappos.pk). 1280x720, H.264 + AAC mono, faststart, 4.8 MB, 67 s. Same address, so the published `video` content needs no change. The YouTube uploads use the same cut (male and female voices).
- Files: `public/media/zap-pos-demo.mp4`, `docs/ARCHITECTURE.md`.

## 2026-12-05: FBR POS ID guide and retail shop page; clothing page udhaar card reworded
- New guide `fbr-pos-id-registration` (autocomplete: "fbr pos id check", "fbr pos registration", "fbr pos client registration"): sales tax registration on Iris first, then e.fbr.gov.pk → Registration → POS Client Registration for each counter (fields as published), the POS registration number, PCT/HS codes, and how ZAP POS stores the POS ID and keeps the FBR token on the main PC (desktop DATABASE 0027, SECURITY). New product page `retail-pos-software-pakistan` ("pos software for retail shop in pakistan"). Both linked from the footer and related lists.
- `shoe-store-pos` (not clothing, as first thought): the "Customers and udhaar" card now reads "Customers and their accounts" (balances and payments), because the app refuses new credit bills since desktop migration 0016. Owner says the udhaar option will be added back; restore the wording when it ships.
- Files: `content/landing-content.json`.

## 2026-12-05: G2 profile added to sameAs
- ZAP POS already has a claimed G2 product page (g2.com/products/zap-pos, overview by Muneeb Akhtar, category Retail POS, updated 27 Nov 2026), so it joins the Organization `sameAs` list in `index.html`. G2 shows Dukaan Rs 2,499 and Brand Rs 6,999 a month: the yearly prices per month; the site's monthly prices are Rs 3,499 and Rs 8,999.
- Files: `index.html`.

## 2026-12-04: Muneeb Khan and Sohaib Awan reviews added to the Google data
- Owner confirmed the two remaining Google reviews on the page are real, so they join the `Review` list in `index.html` (4 ratings, 5 of 5). A fifth is added only with its exact text and name from a real Google review.
- Files: `index.html`, `CLAUDE.md`.

## 2026-12-04: Review stars in Google data, from the two paying customers
- Owner request: add real reviews to structured data (Mint POS shows stars in Google results). The home page `SoftwareApplication` JSON-LD in `index.html` now has `aggregateRating` (5 of 5, 2 ratings) and the two `Review`s from paying Brand customers Quick ADD and Hira Akhtar, word for word as shown on the page and on Google Maps. Muneeb Khan's and Sohaib Awan's reviews stay on the page but are not marked up: earlier notes say the first Maps reviews came from accounts close to the owner, and the owner did not confirm they are independent customers. Google may or may not show stars; it decides.
- Files: `index.html`, `CLAUDE.md`.

## 2026-12-04: "Best POS software in Pakistan" becomes a 16-system comparison; `updated` date on pages
- Owner's Google screenshots ("best pos in pakistan", "top pos in pakistan", Lahore) show Mint POS ranking #1 with its home page and #3 with "Best POS Software in Pakistan 2026: 10 Systems Compared" (updated 3 days before), and other "N compared" list pages ranking too. Our `best-pos-software-pakistan` was a how-to-choose checklist. It now opens with 16 systems in a few lines each (ZAP POS marked "ours", Mint POS, and the 14 systems with a comparison page, built from those pages' sourced rows with a link to each), then keeps the 10-question checklist. New title "Best POS Software in Pakistan 2026: 16 Systems Compared".
- New optional page field `updated` (date the content really changed): byline shows "Updated <date>", Article JSON-LD gets `dateModified`, and the sitemap `<lastmod>` uses it over `published`. Set only when content really changes.
- Not copied: Mint's 5-star rating in results comes from review markup; we add ratings only from real reviews (CLAUDE.md rule 2).
- Files: `content/landing-content.json`, `scripts/prerender.mjs`, `components/InfoPage.jsx`.

## 2026-12-04: More pages from keyword research: dukan ka hisab, billing software, title fixes
- New Roman Urdu guide `dukan-ka-hisab-kaise-rakhein` (autocomplete: "dukan ka hisab kaise rakhe / rakhne wala app / kitab kaise kare") and product page `billing-software-pakistan` ("billing software in pakistan / for retail shop / supermarket billing software"). Linked from the footer and related lists.
- `download` title now "POS Software Download for PC (Windows)" (searches: "pos software free download for pc"); `pharmacy-pos` title adds "Medical Store"; `what-is-pos-software` gets FAQs on the POS full form and what POS means at a bank.
- Credit sales: the desktop app refuses new udhaar bills since migration 0016 (customer ledgers and balances remain), so the new pages do not claim credit billing. Note: `clothing-store-pos` still has a "Customers and udhaar" feature card written earlier; check it with the owner.
- Files: `content/landing-content.json`.

## 2026-12-04: Guides from keyword research: FBR invoice verification and Tier-1 retailers
- Owner request: pages for questions people really ask Google. Google autocomplete (gl=pk) shows big clusters with no page on the site: "fbr invoice verification / online / qr code / how to verify fbr pos invoice" and "tier 1 retailers fbr / list / definition / meaning in urdu".
- New guides `fbr-invoice-verification` (Tax Asaan app steps and SMS 9966, from FBR's POS Invoice Verification page; what a shop should do when a check fails) and `tier-1-retailer-fbr` (section 2(43A) as revised by the Finance Act 2026: chains, AC malls/plazas, Rs 1.2m electricity, Rs 200m turnover, FBR-prescribed; not tax advice).
- Linked from the footer next to the sales tax calculator and from the `related` lists of `fbr-invoicing` and `fbr-pos-integration-guide`.
- Files: `content/landing-content.json`.

## 2026-12-04: Five more comparison pages (Candela RMS, Corn POS, Hulm, Foodnerd, CISePOS)
- Owner request: the rest of the comparisons Mint POS has. New `pages.items`: `zap-pos-vs-candela-rms`, `zap-pos-vs-corn-pos`, `zap-pos-vs-hulm`, `zap-pos-vs-foodnerd`, `zap-pos-vs-cisepos`, same shape as the other comparisons. Facts from each company's own site where reachable (candelarms.com, cornpos.com, hulmsolutions.com, Foodnerd's and CISePOS's App Store listings) and clearly labelled directory listings otherwise; "not stated" where a page does not say. LookPOS and Hisaab were skipped: too little public information (LookPOS) or not a POS (Hisaab.pk is accounting software).
- Linked from the footer Compare group and the `related` lists of `restaurant-pos`, `clothing-store-pos`, `pharmacy-pos`, `zap-pos-vs-nosh` and `best-pos-software-pakistan`.
- Files: `content/landing-content.json`.

## 2026-12-04: POS price guide and ZAP POS vs Nosh, first pages from the Mint POS study
- Owner request: copy what works on mintpos.pk (studied today: ~200 URLs, 16 comparisons, price guide, feature pages, ~140 city × shop-type template pages, guides since April 2025). Template pages are not copied (Google's scaled-content rules); the gaps go to the weekly page task instead.
- New guide `pos-software-price-pakistan`: published monthly prices of seven systems (Tier3, Nosh, Mint POS, ZAP POS, Amanat POS, HysabOne, Moneypex add-ons), each with its source and the check date, plus the hidden costs to ask about. New comparison `zap-pos-vs-nosh` from noshpk.com's home and pricing pages, read today.
- Linked from the footer (Compare group) and the `related` lists of `plans`, `best-pos-software-pakistan` and `restaurant-pos`.
- Files: `content/landing-content.json`.

## 2026-12-04: Plans page explains which plan fits, from a small shop to a big brand
- Owner request: tell clients how each package works for their size. The `plans` page gets a `steps` block "Which plan fits you" with four paper tickets: one counter → Dukaan, more counters → Brand, 2–3 branches → Brand per branch, 4+ branches or a premium brand → Enterprise, each with its real price (from `pricing`) and what that size gains. Two FAQs added (one shop with two counters; start small and move up).
- Files: `content/landing-content.json`.

## 2026-12-04: Cloud sync page (/pos-cloud-sync)
- Owner request: a page for the syncing feature. New `pages.items` entry `pos-cloud-sync`: counters sync with the main PC over the shop network (and bill on their own when it is off), the main PC sends the branch's changes to the cloud about every 30 seconds when online (outbox, nothing skipped), every bill saved exactly once, counters share offline sales for stock, sync problems shown on the main PC, FBR bills and owner-app data catch up. Facts checked against the desktop repo's ARCHITECTURE (Cloud sync, Sync health, offline billing). The power-cut FAQ keeps the UPS wording (CLAUDE.md rule 5b).
- Linked from the footer "ZAP POS" group and the `related` lists of `offline-billing`, `how-it-works` and `cloud-pos-vs-offline-pos`.
- Files: `content/landing-content.json`.

## 2026-12-04: Owner app page (/pos-mobile-app)
- Owner request: the owner app was mentioned across the site but had no page of its own, so Google had nothing to rank for "POS mobile app" searches (Mint POS has a Play Store app). New `pages.items` entry `pos-mobile-app`: what the app shows (sales, branches, stock, products, customers, suppliers, ledger, purchases, shifts), how to install it from zappos.pk/account, and FAQ. It says plainly the app is not in the Play Store or App Store yet and is part of the Brand and Enterprise plans (as `pricing` says).
- Linked from the footer "ZAP POS" group and the `related` lists of `multi-branch-pos` and `how-it-works`.
- Files: `content/landing-content.json`.

## 2026-12-04: Free sales tax calculator page (/sales-tax-calculator)
- New tool page meant to earn backlinks: a free Pakistan sales tax calculator. It adds tax to a price, or takes it out of a price that already includes it, at 18% (standard federal rate on goods) or any rate typed in, with a switch for the extra 4% tax on supplies to unregistered buyers. It runs in the browser only; nothing is stored or sent.
- It is a normal `pages.items` entry (slug `sales-tax-calculator`) with a new optional `calculator` block (words, rates, `extraRate`), so it gets its own head tags, sitemap entry, FAQPage/Article data and llms.txt line from prerender. Linked from the footer "Explore" group and from the `related` lists of `fbr-invoicing` and `fbr-pos-integration-guide`.
- Rates checked against FBR and press reports of the 2025-26 and 2026 framework (18% standard; extra 4% for unregistered buyers). Text tells readers to confirm their own case.
- Files: `components/TaxCalculator.jsx` (new), `components/InfoPage.jsx`, `content/landing-content.json`, `styles.css` (block "Sales tax calculator"), `admin/sections.js`.

## 2026-12-02: Byline back to "the ZAP POS team"
- Owner decision: the guide byline names the team, not a person. `pages.author` was removed from `landing-content.json`; the code that shows a name and writes a `Person` author stays, and is used again if `pages.author` is filled in the admin.

## 2026-12-02: Founder byline on guide pages, six long titles shortened
- Guide pages said "By the ZAP POS team" and named the company as author in Google data. They now show the founder (Muneeb Akhtar, Founder, ZAP POS) in the byline and as a `Person` author in the Article data, which gives Google a real author. Text lives in `pages.author` in `landing-content.json` (editable in admin → Extra pages); if it is empty the old "ZAP POS team" wording is used.
- Titles over 60 characters were shortened so Google does not cut them: the four city pages (dropped "FBR Ready"), `fbr-invoicing` and `daily-cash-closing-shop`.
- Files: `landing-content.json`, `scripts/prerender.mjs`, `components/InfoPage.jsx`, `admin/sections.js`.

## 2026-12-02: Multan, Sialkot, Gujranwala and Quetta pages written out and opened to Google
- The four city pages were short (about 280 words) and marked `noindex`. Each now has its own text of about 460 to 500 words: real local markets, the shops found there, the tax authority (PRA in Punjab, the Balochistan Revenue Authority for Quetta services, FBR for shops that sell goods), a "which shops use what" section, a buyer's checklist, five FAQs and an Urdu card. Sialkot is about sizes and colours, Gujranwala about kitchen printers and barcodes, Quetta about selling by weight (quantities carry three decimals), Multan about family shops moving from paper.
- Only facts the site already states about ZAP POS are used (offline billing, FBR number and QR, kitchen printers, barcodes per size and colour, Rs 3,499 and Rs 8,999 plans, WhatsApp setup). No reviews, customer names or numbers were invented.
- `noindex` removed from the four pages, so they join the sitemap (50 to 54 addresses). File: `landing-content.json`.

## 2026-12-02: Search descriptions shortened, listing links added to structured data
- Seven page descriptions (`fbr-invoicing`, the four city pages, `daily-cash-closing-shop`, `zap-pos-customers`) were 167 to 188 characters; Google cuts at about 160. Each is now 160 or less, same meaning, in `landing-content.json`.
- `index.html`: the Organization `sameAs` list now also has the live Toolradar and TechnologyCounter pages for ZAP POS.
- No layout, price or page-count change. The four city pages stay noindex (unchanged).

## 2026-11-29: "Our customers" page (Quick ADD and Hira)
- New page `/zap-pos-customers` (pages.items, after "about"; footer Help link; share image; sitemap 49 → 50). It says who bought what, with the owner's confirmation that both customers agreed: each saw a live demo in person and bought Brand yearly for two branches. No quotes, ratings, sales figures or photos (owner: no pictures, for privacy); a line on the page says it is not a review. Follows rule 2 (no invented reviews): add a customer's own words, named, only when they share them.
- Files: `landing-content.json`, `public/og/zap-pos-customers.jpg`, docs.

## 2026-11-29: Four comparison pages (Loyverse, Square POS, Shopify POS, CloudPOS)
- New pages in `pages.items` after "vs TransactFlow": `/zap-pos-vs-loyverse`, `/zap-pos-vs-square`, `/zap-pos-vs-shopify-pos`, `/zap-pos-vs-cloudpos`, each with a side-by-side table, short answer, four FAQs, an "Urdu mein" card, related links and a share image; footer Compare column has the four links. Sitemap 45 → 49 addresses; they are also in `llms.txt`.
- Facts come only from each vendor's own public pages, checked 29 Nov 2026 (Loyverse pricing page: free POS, add-ons per store; Square help page: card payments only in eight countries, Pakistan not listed; Shopify app page: POS Lite with a Shopify plan, POS Pro US$89 a month per location; cloudpos.pk grocery page: Basic/Business Pro/Enterprise yearly plans, setup fees, add-ons). Where a page does not say (FBR for Loyverse, Square and Shopify; offline for Square and Shopify; Square prices) the table says "not stated" / "not covered on the pages we read". ZAP POS columns reuse existing site wording and published prices. Files: `landing-content.json`, `public/og/*.jpg` (regenerated with `scripts/make-og-images.py`), docs.

## 2026-11-28: FBR and "POS kya hota hai" pages tuned to what Google already shows
- Search Console (7 days) showed our first impressions for "fbr pos invoicing system", "fbr pos invoice", "pos kya hota hai" and "zap pos". Page titles now carry those words: `/fbr-invoicing` ("FBR POS Invoicing System in Pakistan | FBR Invoice | ZAP POS", new description and short answer, two new FAQ items "What is an FBR POS invoice?" and "How does the FBR POS invoicing system work in ZAP POS?"), `/fbr-pos-integration-guide` (title with "FBR POS Invoice") and `/pos-software-kya-hai` (title starts "POS Kya Hota Hai?"). New wording uses only claims already on the site (POS ID and token, fiscal format, invoice number and QR code, tax by payment method). Files: `landing-content.json`, docs.

## 2026-11-28: Faster pages (less JavaScript and HTML per visit)
- Every built page carried the text of all 48 pages twice: in its HTML snapshot (`#zap-content`, ~225 KB) and inside the public JavaScript (`landing-content.json` bundled through `content.js`). Now: `scripts/prerender.mjs` writes a snapshot with the full text of that page only (other pages cut to slug/menu/icon, which is all the related-links row draws); `lib/content.js` no longer imports the JSON; new `lib/defaults.js` exports `defaultContent` for admin, account, invoice and the build; `App.jsx` uses the snapshot as its base (`initialContent`) and `main.jsx` loads the JSON on demand only in `npm run dev`.
- Measured locally with Lighthouse (mobile preset, simulated slow 4G, median of 3, uncompressed local server, so absolute numbers are lower than on Vercel): home page Performance 88 → 97, first/largest paint 3.0 s → 2.0 s, page weight 1,051 KB → 639 KB; /plans 90 → 97, 2.9 s → 2.0 s, 1,015 KB → 605 KB. Home HTML 320 KB → 121 KB; shared script 112 KB → 50 KB gzipped. SEO and Best Practices stay 100.
- Checked: hydration without console errors on /, /plans, a guide and a city page; Monthly/Yearly toggle; admin, account and invoice load; `npm run dev`; a returning visitor with saved content. Files: `scripts/prerender.mjs`, `src/App.jsx`, `src/main.jsx`, `src/lib/content.js`, new `src/lib/defaults.js`, `AccountApp.jsx`, `InvoicePage.jsx`, `AdminApp.jsx`, `entry-server.jsx`, docs.

## 2026-11-28: New guide page "Closing the day at your shop" (/daily-cash-closing-shop)
- New page in `pages.items` (after "Counting stock"), Guides footer link "Closing the day", share image `public/og/daily-cash-closing-shop.jpg`. Five-step end-of-day routine (close shift, blind cash count, compare with expected cash, check cancels/returns/discounts, record difference). ZAP POS statements match the database: `close_shift` takes the counted cash, `shift_expected_cash` = opening + cash sales + pay-ins - pay-outs, a variance above the branch limit needs a manager, business day = calendar day. Sitemap now has 45 addresses; the page is also in `llms.txt`. Lighthouse Accessibility 100.
- The published Supabase copy has no `pages` key, so it goes live with the deploy. Files: `landing-content.json`, `public/og/`, docs.

## 2026-11-28: Accessibility score 89 → 100 (Lighthouse, light and dark)
- Pricing Monthly/Yearly switch: buttons now have `role="tab"` and `aria-selected` (a tablist needs tabs).
- Contrast (WCAG AA 4.5:1): `.btn-primary` is `--brand-600` (hover `--brand-700`), and in dark mode fixed `#0a74d6` / `#075fb3` because the dark theme lightens the brand tokens; `.stamp` uses `--brand-700` (dark: `#075fb3`); `.bubble em` is `#475569` (dark incoming bubbles `#94a3b8`); footer text `#94a3b8`; dark `.chat-day` `#94a3b8`; `.ip-byline` uses `--muted` instead of opacity; dark pricing toggle `#0a74d6`.
- Heading order: footer column titles and the "related pages" title are `h3` (CSS selectors `.footer h3`, `.ip-related h3`).
- Demo video play button: accessible name now contains the visible text ("Play demo video: 1 minute · sound on").
- Checked with Lighthouse on /, /plans, /multi-branch-pos, /pos-software-lahore, /about in light and dark: all 100. Files: `styles.css`, `Pricing.jsx`, `Sections.jsx`, `InfoPage.jsx`, `DemoVideo.jsx`, docs.

## 2026-11-28: Facebook Page added to the footer and search data
- The ZAP POS Facebook Page (https://www.facebook.com/profile.php?id=61597072678116, made by the owner on 28 Nov 2026) is now `links.social.facebook` (the footer icon shows, it was empty before) and a `sameAs` entry in the JSON-LD in `index.html`. Editable in admin → Links; shorten to the username link if the owner sets one.
- Files: `src/content/landing-content.json`, `index.html`, docs.

## 2026-11-27: Crunchbase page added to the footer and search data
- ZAP POS now has a Crunchbase company page (https://www.crunchbase.com/organization/zap-pos, made by the owner). It is a new `links.social.crunchbase` link (footer icon "ZAP POS on Crunchbase", new `crunchbase` icon) and a `sameAs` entry in the JSON-LD in `index.html`. Editable in admin → Links.
- Files: `src/content/landing-content.json`, `components/Sections.jsx`, `components/Icons.jsx`, `index.html`, docs.

## 2026-11-26: licence codes shown as ZAP-XXXX-XXXX-XXXX
- Owner request: the 12-character code looks like `ZAP-XXXX-XXXX-XXXX` (same 12 characters, grouped by 4 with a ZAP prefix). Only the display changed: the stored `short_code` is still 12 characters, so every code already made (e.g. Zohaibbaloch's) works unchanged. `activate_licence()` also accepts the `ZAP-` prefix and dashes (schema §25). Admin → Plans shows, copies and sends the grouped form (`fmtCode` in `admin/PlanCodes.jsx`). Desktop 1.9.155 accepts and shows it at setup.
- Files: `supabase/schema.sql`, `admin/PlanCodes.jsx`, `admin/admin.css`, docs.

## 2026-11-26: 12-character licence codes
- Owner request: a short code to type instead of the long `ZAP1-…` key. `plan_codes.short_code` (schema §26): 12 characters from `A–Z` (no I, O) and `2–9`, made by trigger `plan_codes_short` (`make_short_code()`), unique, back-filled for old keys. `activate_licence()` accepts the short code or the long key, and returns the signed key (`key`) only after its checks pass, so ZAP POS never holds a licence before ZAP's yes. Long keys still work in Settings → Plan and `licence_status()`.
- Admin → Plans: the new-key sheet shows the 12-character code (big, selectable), Copy code and the WhatsApp message use it; the list shows it under each client. `make-plan-code` returns `short_code` (deployed, version 6). Desktop 1.9.153 asks for it at setup.
- The new-key form no longer pre-fills an old shop code that is not 2 to 6 letters or digits (it had pre-filled BALOCHAUTO and the server refused it).
- Files: `supabase/schema.sql`, `supabase/functions/make-plan-code/index.ts`, `admin/PlanCodes.jsx`, `admin/admin.css`, docs.

## 2026-11-26: ZAP POS setup checks the typed licence key online (`activate_licence`)
- Owner decision: setup must always ask for the key and never fill it in; ZAP's cloud decides. New schema §25 `activate_licence(p_code)`: signed-in users only (anon refused), flood-limited (`rate_ok`, 20 per 2000 s). Answers `ok` with the key's shop code, PCs and paid-until, or a reason: `login`, `unknown`, `revoked`, `replaced`, `ended`, `other_account` (the shop belongs to another login), `other_shop` (this login already has a different shop). A shop with no login yet is linked to the caller (same as `claim_shop`). Applied as migration `activate_licence`; tested in a rolled-back transaction. Desktop 1.9.153 uses it; `licence_lookup()` stays for older versions.
- Files: `supabase/schema.sql`, docs.

## 2026-11-26: Licence keys only for 2–6 character shop codes
- Bug: a key made for shop code BALOCHAUTO (10 letters) stopped the client's ZAP POS setup at "Creating the shop database"; ZAP POS's database only accepts 2 to 6 letters or digits. Admin → New licence key now allows only 2 to 6 (`maxLength`, `pattern`, hint) and the `make-plan-code` edge function refuses anything else (deployed, version 5). The BALOCHAUTO key was revoked. Desktop 1.9.152 also refuses such keys with a plain message.
- Files: `admin/PlanCodes.jsx`, `supabase/functions/make-plan-code/index.ts`, docs.

## 2026-11-26: Owner app and WhatsApp number in the hero; demo buttons open WhatsApp
- Owner request (like Mint POS's top): under the hero's Download / Book a demo buttons, a row of badges: Owner app for Android, Owner app for iPhone (same links as the final section) and "Free demo on WhatsApp" with the number (Brand → phone, written 0339 0035603). Two badges side by side and the WhatsApp one full width on phones. New `hero` fields `appSmall, android, iphone, whatsappSmall`; CSS `.hero-stores`.
- Owner request: every "Book a free demo" button (hero, pricing, video, final section, extra pages) now opens WhatsApp to his number with a ready message (the plan name when clicked from a plan). The demo form was removed (`LeadForm.jsx`, its `lead-*` CSS, the `leadForm` content key and admin tab); new key `demoWhatsApp` with its admin tab "Demo on WhatsApp". Privacy page line about the form updated.
- Hero trust line changed from "Free trial · No card needed" to "Free demo · FBR integrated" (there is no free trial since 1.9.139). Published content updated (hero.trust, leadForm removed).
- Files: `Hero.jsx`, `App.jsx`, `components/LeadForm.jsx` (deleted), `styles.css`, `landing-content.json`, `admin/sections.js`, `CLAUDE.md`, docs.

## 2026-11-26: Admin pop-up windows were see-through
- Bug (owner screenshot, New licence key): the admin's pop-up sheets (new key, lead, payment) render outside `.adm`, so the glass colour variables were undefined there and the sheet had no background: dark text on the dimmed page. Now the glass variables are set on `:root` too (light and dark), so every admin pop-up, toast or page piece gets them wherever it is placed, and `.adm-sheet` falls back to `--surface`.
- Files: `admin/admin.css`, docs.

## 2026-11-26: Log in instead of Download in the phone header
- Owner request: on phones (≤720px) the top bar shows a blue **Log in** button (to `/account/`) in place of **Download**, since phones can't run the Windows app; tablets and computers keep Download. New classes `.nav-dl` / `.nav-login-phone` (rules next to `.nav-login` and in the 720px block of `styles.css`).
- Files: `components/Sections.jsx`, `styles.css`, docs.
## 2026-11-25: Light mode by default
- Owner request: every page (website, `/admin/`, `/account/`, `/invoice/`) now opens in light mode unless the visitor has picked dark with the theme button (saved in `zap-theme`); the device setting is still ignored. Replaces the dark-by-default rule of 20 Nov. Home page `theme-color` is now white.
- Files: `index.html`, `admin/index.html`, `account/index.html`, `invoice/index.html`, `components/Sections.jsx`, docs.

## 2026-11-25: Search data: site name and Dukaan offer
- Google showed "zappos.pk" with a plain globe in results (new domain; Google fetches the favicon and site name on its own schedule, often 1–3 weeks). The favicon setup was already correct (48x48 .ico, svg, 192 png on every page). Added `alternateName` to the WebSite data to help Google show "ZAP POS" as the site name, and removed "Free trial, no card required" from the Dukaan offer (there is no free trial since 1.9.139).
- Files: `index.html`, docs.

## 2026-11-25: Plans open on yearly prices
- Owner request: the pricing section's Monthly/Yearly switch now starts on Yearly (per-month equivalent, "billed yearly"); visitors can still switch to Monthly.
- Files: `components/Pricing.jsx`, docs.

## 2026-11-25: Quick ADD and Hira Akhtar reviews added
- Owner decision: added the Quick ADD and Hira Akhtar Google Maps reviews, word for word, labelled "Google review", above the two existing ones (4 in total). Both are now paying Brand customers (2 branches each, invoices #1003 and #1004, leads added with source "In person") and saw the full demo. Claude had held them back because they describe live cafe use across branches that hadn't started yet; the owner confirmed payment and asked for them to go up. Built-in JSON and published `site_content.reviews`.
- Files: `landing-content.json`, docs; Supabase `site_content`, `leads`, `bills`.

## 2026-11-25: First reviews on the home page
- Owner decision: the reviews section shows two of the Google Maps reviews in place of the three placeholders: Muneeb Khan ("Great software for billing and pharmacy ✅") and Sohaib Awan ("Good software"), each labelled "Google review" (no shop or city given, so none invented). The owner vouched for them; Claude had flagged that the first five Maps reviews came from accounts close to the owner. Built-in JSON and published `site_content.reviews`.
- Files: `landing-content.json`, docs; Supabase `site_content`.

## 2026-11-25: Footer icons hover and click properly
- Owner report: the footer's social icons didn't react on hover and the big "ZAP POS" wordmark lit up instead. The wordmark's huge letters (line-height .8) reach up over the icons, so the mouse was on the wordmark. `.footer > .container` now sits above it (`position: relative; z-index: 1`, wordmark `z-index: 0`); checked every icon at 1366px and 390px, top to bottom edge. Also the hover now moves only the icon (svg), not the button, so the mouse can't slip off a moving target.
- Files: `styles.css`, docs.

## 2026-11-25: Google Maps listing linked from the site
- The Google Business Profile is live ("ZAP POS- All-in-One POS & Billing Software", Gulberg III, Lahore). Its stable link `https://maps.google.com/?cid=7831547452859924468` is now `links.social.google` (built-in JSON and published `site_content`), shown as a map-pin icon in the footer ("ZAP POS on Google Maps"), and added to the Organization `sameAs` in `index.html`. The footer's social list is now `[key, icon, label]` triples and skips a link that isn't set.
- Not done on purpose: showing the listing's reviews on the site. The first five came within hours from the owner's own accounts, a former workplace and a relative, and two describe features no connected shop has used yet; rule 2 (never invent customer reviews) applies. Add real customer reviews later. No `aggregateRating` markup (Google ignores self-served ratings for a business's own site).
- Files: `Sections.jsx`, `index.html`, `landing-content.json`, docs; Supabase `site_content` (`links.social.google`).

## 2026-11-25: Hero badge bolt blinks blue
- Owner request: the bolt in the hero's "Made for shops in Pakistan" badge now glows and blinks blue slowly (2.6 s), like a live light. `Kicker` gets a `live` prop (class `kicker-live`, filled bolt; used only in `Hero.jsx`), CSS `.kicker-live svg` + `@keyframes kickerLive` next to `.kicker` in `styles.css` (brand tokens, so light and dark both work; reduced motion stops it by the global rule). Named `kicker-live`, not `live`, because `.live` is the small green dot.
- Files: `Bits.jsx`, `Hero.jsx`, `styles.css`, docs.

## 2026-11-25: WhatsApp logo on the floating button
- Owner request: the round button bottom-right showed a plain chat bubble (the outline `whatsapp` icon drawn filled loses its phone). New filled icon `whatsappLogo` in `Icons.jsx`, the standard WhatsApp glyph (Simple Icons path; a first hand-drawn version had the wrong phone shape and was replaced the same night), used by `WhatsAppFloat.jsx` and the final section's WhatsApp badge. The outline `whatsapp` icon stays for buttons that draw it as a line.
- Files: `Icons.jsx`, `WhatsAppFloat.jsx`, `Sections.jsx`, docs.

## 2026-11-25: The site now says the owner app is available on Android and iPhone
- Owner request: the app exists now (installable from `/account/` on both, with products, customers, ledger, purchases and shifts since ZAP POS 1.9.150), so the "coming soon" lines are gone. Night stop of the day timeline (`day`), the plan row (`pricing`: "Owner app for Android and iPhone"), the cloud-vs-offline guide and the facts page (new "Owner app: Android and iPhone" fact; it says plainly the app installs from the website and isn't in the Play Store or App Store yet). New FAQ "Is there an app for my phone?" with the install steps.
- Changed in the built-in JSON **and** the published Supabase `site_content` (`day`, `pricing`, `faq` are published; the FAQ array was extended there too).
- Files: `landing-content.json`, docs; Supabase `site_content`.

## 2026-11-25: Phone app step 2: products, customers, suppliers, ledger, purchases, categories, shifts from the phone
- Owner wants everything Mint POS's app has. Needs ZAP POS **1.9.150** on each main PC (desktop repo: `db/migrations/0039_owner_app.sql`, `CloudSync.CommandsOnceAsync`); cloud side `cloud/0008_owner_app.sql` in the desktop repo, applied to Supabase (migration `cloud_0008_owner_app`).
- **Products tab** (was Stock): Total / Low / Out cards (tap to filter), search by name or barcode, All / Standard / Weighted / Variant pills, each product with category, type, price and stock (`my_products`). With main PCs older than 1.9.150 it falls back to the low-stock list and says to update.
- **Me › Shop**: Customers and Suppliers (`my_parties`: search, what they owe you / you owe them, each with balance; tap = ledger via `my_ledger` with running balance), Purchases (`my_purchases`: this month / all, total and still to pay, tap = bill lines), Categories (`my_categories`, product counts).
- **Open and close a shift from the phone** (owner chose to allow it): Home's Open shift and Shifts & cash › Open a shift open a sheet (branch, counter from `my_shifts.counterList`, opening cash); each open shift has Close shift (shows what should be in the drawer, asks the cash the cashier counted). `my_command` queues it; the sheet watches `my_commands` (3 s, up to 2 min) and says Done, refused with the main PC's reason and next step, or expired (main PC offline over 10 min). `my_shifts` now also returns `counterList` and each shift's `branchId` (schema §24, migration `my_shifts_counter_list`).
- Texts `account.owner.app` (new keys; `gotIt`, `openShiftSoon`, `productsSoon`, `stockEmptyTitle`, `stockEmptyText`, `stockFilters`, `onWay`, `noListText` removed); CSS `.pa-form`, `.pa-mini`, `.pa-cmd`, `.pa-spin`.
- Files: `src/account/PhoneConsole.jsx`, `admin/admin.css`, `landing-content.json`, `supabase/schema.sql`, docs.

## 2026-11-25: Phone app rebuilt in card style (step 1 of the owner app)
- Owner sent screenshots of Mint POS (dashboard tiles, sales filters, products, profile menu, floating bottom bar) and asked for the same features and a similar layout without copying it. `PhoneConsole.jsx` is rewritten as a card-based app in ZAP blue (yellow only for today's bar): Home, Branches, Sales, Stock, Me, plus Shifts & cash, Stock transfers, Support from branches and Plan screens, a branch picker, a bill receipt sheet, and a floating bottom bar with a sliding blue pill (Mint POS uses a green bubble in a curved notch; ours is deliberately different).
- New Supabase functions (schema §24, applied as migration `owner_app_reads`): `my_sales` (bills by date range and branch, with totals), `my_shifts` (open drawers and today's closed shifts, cash taken, counters), `my_support` (help requests from the owner's branches). Signed-in only, owner's own branches only; tested with throwaway data in a rolled-back transaction (owner sees own bills, another login sees none, anon refused).
- Step 2 (needs a ZAP POS desktop update): opening/closing shifts from the phone (owner chose to allow it), and the full product list, parties, ledger, purchases and categories, which the cloud does not receive yet. The app says so where those would be.
- Old phone texts `account.owner.ph*` and the `.ph-*` CSS removed; new texts `account.owner.app`, CSS `.pa-*`. New icons `home`, `refresh`, `user`, `swap`, `headset`, `key`, `trash`.
- Files: `src/account/PhoneConsole.jsx`, `admin/admin.css`, `components/Icons.jsx`, `landing-content.json`, `supabase/schema.sql`, docs.

## 2026-11-25: The owner app installs on phones only
- Owner request: Windows (and Mac) users must not install the owner app. The manifest link is no longer in `account/index.html`; `src/account/main.jsx` adds it and registers `sw.js` only when `isPhone()` (`ownerData.js`: Android, iPhone, iPad), so Chrome/Edge on a computer never show "Install app". On a computer, a worker left from an earlier visit is unregistered. `InstallHint.jsx` shows nothing on a computer, except after the home page's Android/iPhone button, where it says to open zappos.pk/account on the phone (`account.owner.installOnPhone`).
- Files: `account/index.html`, `src/account/{main.jsx,ownerData.js,InstallHint.jsx}`, `landing-content.json`, docs.

## 2026-11-25: App buttons restyled as store-style badges
- Owner found the final section's Android / iPhone / WhatsApp buttons dull and sent the official Play Store / App Store badges as the look to follow. Restyled `.store` (`styles.css`) to that look: black, thin white border, small line over a big name in `--font-head`, large icons (green Android robot, white Apple, green WhatsApp). The official badges themselves are **not** used: Google and Apple allow them only for apps listed in their stores, and ZAP POS isn't yet (rule 5b: copy must stay true). Swap in the real badges once the store apps exist. Hover moved into the hover media block (rule 4); the old `.final .store` and dark-theme overrides removed (the section is always dark).
- Files: `styles.css`, `Sections.jsx`, docs.

## 2026-11-25: Android and iPhone buttons install the phone app
- Owner request: the final section's store buttons went nowhere (`#`) and said "Google Play" / "App Store", where there are no apps yet. They now read "Owner app for Android" / "Owner app for iPhone" (text in `finalCta.appSmall/android/iphone`, new `android` icon; the unused `gplay` icon removed) and open `/account/?install=android|iphone` (`links.googlePlay` / `links.appStore`, built-in JSON **and** published Supabase `site_content`). There the log-in page shows the install card for that phone: Chrome's Install button when Android offers it, otherwise "Show me how" with that phone's three steps (`installStepsAndroid` for Chrome's ⋮ menu, new `dots` icon; `installSteps` for Safari Share). The plain log-in page still shows no card (owner decision above). Admin labels and the dashboard checklist now say Android app / iPhone app.
- Files: `Sections.jsx`, `Icons.jsx`, `AccountApp.jsx`, `InstallHint.jsx`, `admin/admin.css` (`.acc-install`), `admin/sections.js`, `admin/Dashboard.jsx`, `landing-content.json`, docs; Supabase `site_content` (`links`).

## 2026-11-25: No install card on the log-in page (owner decision)
- Tried showing "Put ZAP POS on your phone" under the log-in box; the owner doesn't want it there, so it was taken back out. The card stays only inside a linked owner's console (Today tab). Anyone else installs from Chrome's ⋮ menu → Install app (Android) or Safari Share → Add to Home Screen (iPhone).

## 2026-11-25: Owner console as a phone app (PhoneConsole)
- Owner request ("make it a masterpiece, human, not AI-looking"). On a phone (≤700px, also when installed) `/account/` now shows `src/account/PhoneConsole.jsx` instead of the shrunken desktop console: built like a shop register, not a dashboard. Today = sales in the receipt font (`--font-mono`) that settles slowly to its value, the comparison in plain words ("2% less than last Wednesday (Rs …)"), a hairline ledger (bills, cash, refunds, discounts, cancelled), last 7 days as plain bars with today's in yellow, and a ranked branch list. Tabs at the bottom: Today, Branches (tap a branch for its day, top sellers numbered like a bill, running low), Stock (out, low, transfers on the way across all branches), Plan (the plan/invoices content plus help, theme and log out). Pull down to refresh (an installed iPhone app has no reload), and figures reload when the app is reopened.
- Offline (owner left it to me; chose the useful default): the last figures and account loaded are kept on the phone (`zap-owner-cache`, `zap-account-cache` in localStorage) and shown with "No internet on this phone. These are the figures from 9:38 pm." Both are removed on sign-out (`AccountApp.jsx`). This replaces the earlier "no business data on the phone" note. The service worker (`zap-account-v2`) now saves the page **and** the script/style files it names at install, so the app opens offline the first time too.
- iPhone install: the card's "Show me how" opens a bottom sheet with the three Add to Home Screen steps (new `share` icon). `viewport-fit=cover` for the notch and home bar.
- Desktop layout unchanged. Helpers shared by both layouts moved to `src/account/ownerData.js`.
- Files: `account/index.html`, `public/account/sw.js`, `src/account/{PhoneConsole.jsx,ownerData.js,OwnerConsole.jsx,AccountApp.jsx,InstallHint.jsx,main.jsx}`, `components/Icons.jsx`, `admin/admin.css` ("Owner console on a phone" block, install sheet), `landing-content.json` (`account.owner.ph*`, `install*`), docs.

## 2026-11-25: Owner console is installable on phones (PWA)
- Owner decision: no store apps yet (Android app "soon", iPhone later); until then `/account/` installs from the browser at no cost. Android/Chrome shows an "Install app" button; iPhone Safari has no prompt, so a hint explains Share → Add to Home Screen. Opens full screen with the ZAP icon.
- `public/account/manifest.webmanifest` (scope and start `/account/`, standalone, 192/512/maskable icons), `public/account/sw.js` (service worker, scope `/account/`: keeps only the page shell and hashed `/assets/`, never Supabase data, so no business data is stored on the phone; offline it opens the saved shell and the console says it can't load). `account/index.html` gets the manifest, theme-color and Apple meta tags; `src/account/main.jsx` registers the worker; `src/account/InstallHint.jsx` is the card (hidden when installed or dismissed, remembered in localStorage); text in `account.owner.install*`; CSS `.own-install*` at the end of `admin/admin.css`.
- No CSP change needed (`worker-src` and `manifest-src` fall back to `'self'`). Real store apps later could wrap this same page.
- Files: as above, `landing-content.json`, docs.

## 2026-11-24: X icon removed from the footer
- Owner request: no X (Twitter) icon. Removed it from the footer list in `Sections.jsx`, the now-unused `x` icon in `Icons.jsx`, and `links.social.x` in the built-in JSON and the published Supabase `site_content`. Footer social icons are now LinkedIn, Facebook and Instagram.
- Files: `Sections.jsx`, `Icons.jsx`, `landing-content.json`, docs; Supabase `site_content` (`links.social`).

## 2026-11-24: Instagram link
- Instagram account `zappos._.pk` added: footer social link (`links.social.instagram`, in the built-in JSON **and** the published Supabase `site_content`, since published text overrides the built-in) and the home page's `sameAs` in `index.html`. Facebook and X are still empty (`#`).
- Files: `landing-content.json`, `index.html`, docs; Supabase `site_content` (`links.social.instagram`).

## 2026-11-24: Owner app and dashboard wording (owner decision)
- Owner's decision: the dashboard of all branches is live through sign-in at `zappos.pk/account` on any phone or browser; a dedicated owner app is "coming soon" for Android (an iPhone app is planned for later, per the owner).
- Removed the old promises of an iPhone and Android app: the "Night" step of `day` ("Check sales from bed") and the plan feature row "Live sales app (iOS + Android)" (`pricing`), in the built-in JSON **and** in the published Supabase `site_content` (`day`, `pricing`; published text overrides the built-in). `zap-pos-facts` "What it doesn't do yet" no longer lists the owner app or the all-branch dashboard, and the cloud-vs-offline guide's "Where ZAP POS fits" says the same.
- Size and colour variants: settled as **live** (ZAP POS 1.9.147 added them, per the 2026-11-24 clothing and shoe pages entry; the stale "planned" lines in `zap-pos-facts` and the cloud-vs-offline guide were left over from before). Both now say they exist. The facts "doesn't do yet" section keeps only Mac or Android counters and an Urdu interface, plus the Android owner app.
- Files: `landing-content.json`, docs; Supabase `site_content` (`day`, `pricing`).

## 2026-11-24: 404 page and two more comparison pages (OneClickPOS, TransactFlow)
- **404 page:** `scripts/prerender.mjs` now writes `dist/404.html` (Vercel serves it with a 404 status for any address that is not a page; before, visitors saw Vercel's bare "NOT_FOUND"). It is plain HTML with the site styles and no script bundle (so it never tries to draw the home page at a wrong address), `noindex, follow`, no canonical, no share tags, no structured data, a home button and nine links to the main pages. Styles: block `.nf*` at the end of `styles.css` (hover twin inside a hover media query).
- **New pages** `/zap-pos-vs-oneclickpos` and `/zap-pos-vs-transactflow` (footer group "Compare", `related` lists of the Oscar and Moneypex pages updated, share images `public/og/*.jpg`). Competitor cells come only from each company's own pages and its own vendor listings (OneClickPOS: oneclickpos.pk blog and FBR pages plus its GoodFirms listing; TransactFlow: transactflow.pk pages plus its Product Hunt, GoodFirms and SourceForge listings). Where the sources disagree the cell says so (OneClickPOS calls itself cloud-based on its pages and offline without cloud dependency in its listing), and where nothing is stated it says "not stated". Its Urdu interface, 2018 start and 1000-business claims are quoted as its own claims, not verified. Sitemap now 44 addresses.
- **ZivoxPOS page not built:** its own site (zivoxpos.online) could not be opened from here and it is pharmacy-only, so only third-party listings were available.
- Still open for the owner: the `zap-pos-facts` contradiction (its "doesn't do yet" section lists size/colour variants, owner app and owner dashboard as planned, its own FAQ says yes), Search Console requests for the other pages, directories, reviews, PageSpeed.
- Files: `scripts/prerender.mjs`, `src/styles.css`, `landing-content.json`, `public/og/`, docs.

## 2026-11-24: SEO round 2 (screenshots, share images, orphans, byline)
- Home hero description now says "point of sale (POS) software in Pakistan" (also updated in the published Supabase `site_content`, since published text overrides the built-in; the locked headline and POS scene are untouched). The demo poster has alt text (`video.posterAlt`).
- Screenshot `public/media/zap-pos-billing-screen.jpg` (cropped from the demo poster) added with alt text to nine pages through the new `image` field (restaurant, supermarket, kiryana, bakery, offline billing, how it works, many counters, FBR invoicing, Lahore). One image repeated: more varied real screenshots would be better.
- Per-page share images: 41 files in `public/og/` (3.5 MB) made by `scripts/make-og-images.py`; prerender points `og:image` and `twitter:image` at them. Pages marked `noindex` have none.
- Orphan pages (Karachi, Islamabad, Rawalpindi, Faisalabad, Peshawar, About, Roman Urdu "kya hai") now get links from related lists of industry and other pages.
- Byline on pages with a publish date: "By the ZAP POS team · Published <date>" (no invented person).
- Still needs the owner: Search Console and Bing, backlinks and directories, verified Google profile, real reviews, PageSpeed check, YouTube demo, the `zap-pos-facts` contradiction.

## 2026-11-24: SEO clean-up (titles, links, offers, lastmod)
- Every indexed page now has a title of 60 characters or fewer and a description of 155 or fewer (the audit found about 25 titles and 30 descriptions over the limit; they would be cut off in results).
- Internal links: 28 pages got a curated `related` list (replacing the generic strip, which only repeated the footer), and 36 contextual links `[words](/slug)` were added in article text. New helper `withLinks` in `InfoPage.jsx`; link style `.ip-article p a`.
- Structured data: the home page `SoftwareApplication` now has two `offers` (Dukaan PKR 3,499, Brand PKR 8,999 per branch), matching the published plans (checked in Supabase). The home description was shortened to 155.
- Sitemap: `<lastmod>` is written for pages that have a real `published` date; none are invented.
- Still open (needs the owner): Search Console and Bing, backlinks and directories, the verified Google profile, real reviews, a PageSpeed check, a YouTube demo, and the contradiction between `zap-pos-facts` ("planned": variants, owner app, all-branch dashboard) and the plans and clothing pages.

## 2026-11-24: City pages made distinct, weak ones noindexed
- Following an SEO review (near-identical city pages risk Google's doorway and scaled-content policies), each city page now has its own description, headline, four-question FAQ and a "What to check before you choose in <city>" section; the repeated load-shedding and set-up sections were removed.
- New page field `noindex` (prerender writes `noindex, follow` in place of the site-wide robots tag; page dropped from `sitemap.xml` and `llms.txt`). Set on Multan, Sialkot, Gujranwala and Quetta, whose local detail is thinnest. Remove `noindex` once a page has real local content. Sitemap is now 42 addresses.
- Local facts (markets, authority notes) are general knowledge and unverified per city. Files: `landing-content.json`, `scripts/prerender.mjs`, docs.

## 2026-11-24: Comparison pages (Oscar POS, Moneypex)
- New pages `/zap-pos-vs-oscar-pos` and `/zap-pos-vs-moneypex` (footer group "Compare"), with a new `compare` block in `InfoPage` (table on desktop, stacked cards on mobile; `.ip-compare`). Every competitor cell comes from that company's own public pages (checked 24 Nov 2026); where their site is silent the cell says "not stated", never a cross. Each page has a "checked on" note. The first draft idea of copying Mint POS's table was dropped because its claims that Oscar has no offline mode and no FBR contradict Oscar's own site.
- CisePOS and LookPOS pages not built: only third-party listings found.
- **Open problem for the owner:** `zap-pos-facts` says size and colour variants, the owner app and the online all-branch dashboard are "planned", while `clothing-store-pos`, `shoe-store-pos` and the plans page say they exist. The comparison pages avoid those claims; fix whichever page is out of date, and re-check the Brand plan row.
- Files: `landing-content.json`, `InfoPage.jsx`, `styles.css`, docs.

## 2026-11-24: City pages
- Ten city pages `/pos-software-<city>` (lahore, karachi, islamabad, rawalpindi, faisalabad, multan, peshawar, sialkot, gujranwala, quetta) with a footer group "POS by city". Lahore is the main one and has two extra sections (made in Lahore, which Lahore shops use what). Each city has its own markets and shop types, tax authority note (PRA for Punjab, SRB for Karachi, KPRA for Peshawar, FBR for goods; Quetta and Islamabad say to check) and a local paragraph, plus the short Urdu box.
- Claims kept true: no on-site visit or local office promised (setup is "over WhatsApp"), no SRB/BRA integration claimed (only that the tax office prints on the receipt), power-cut rule kept. Market names are general knowledge, not verified per city: check them.
- Files: `landing-content.json`.

## 2026-11-24: Urdu summary on every page (replaces the separate Urdu pages)
- Owner asked for a few lines of Roman Urdu and Urdu on each page instead of separate pages, so the three extra pages (`fbr-pos-integration-kya-hai`, `cloud-pos-ya-offline-pos`, `fbr-pos-integration-urdu`) were reverted and every extra page got an `urdu` field: a card "Urdu mein · اردو میں" under the short answer with 1-2 sentences in Roman Urdu and in Urdu script.
- Files: `landing-content.json`, `InfoPage.jsx`, `styles.css` (`.ip-urdu`, `--urdu-font`), docs. The Urdu text was written by Claude: have a native reader check it. Not added to the home page.

## 2026-11-24: Cloud vs offline-first POS guide
- New guide `/cloud-pos-vs-offline-pos` (footer "Guides", sitemap, `llms.txt`): compares the two kinds of POS on internet drops, speed, branches, FBR/PRA, data and cost, with a buyer checklist. It names no competitor and makes no claims about any other product's features; it says to test each vendor. Keeps rule 5b (a power cut also stops the PC). File: `landing-content.json`.

## 2026-11-24: FBR integrator licence stated (owner confirmed)
- Owner confirmed ZAP POS holds an FBR integrator licence. `/fbr-pos-integration-guide` (fits section and the "Can any POS" FAQ) and the first FAQ of `/fbr-invoicing` now say so. The licence number is not shown; add it if the owner wants it. Keep this true: remove the claim if the licence lapses.

## 2026-11-24: FBR integration wording (owner decision)
- Owner confirmed ZAP POS does the FBR integration itself. `/fbr-pos-integration-guide` ("Where ZAP POS fits") and the first FAQ of `/fbr-invoicing` now say the integration is built in and we set it up with the shop. No claim of an FBR integrator licence is made: add it only if/when ZAP POS holds one.

## 2026-11-24: FBR POS integration guide
- New guide `/fbr-pos-integration-guide` (footer "Guides", sitemap, `llms.txt`, FAQ data): who must integrate (Tier-1 retailers and persons FBR notifies), what the electronic invoice carries (FBR invoice number, QR code), the licensed-integrator rule (PRAL can act as one), what the rules allow for non-integration (penalty, sealing until integrated), Punjab's separate PRA e-IMS for restaurants and hotels, a buyer's checklist, and a sources line. Written from FBR's POS pages and booklet, FBR's FAQs, SRO 69(I)/2025 and news reports (Dawn, Business Recorder, Express Tribune, ARY), checked 24 Nov 2026. It gives no penalty amounts from FBR (they are in the law and can change) and says it is not legal or tax advice.
- It says nothing about whether ZAP POS is itself a licensed integrator. **Open question for the owner:** FBR's rules say integration must go through a licensed integrator, while `/fbr-invoicing` says ZAP POS "works with FBR's POS integration" using the shop's own POS ID and token. Decide how the integration is set up and worded, and change `/fbr-invoicing` if needed.
- Files: `landing-content.json` (page and footer link). The published copy has no `pages` key, so it goes live with the deploy.

## 2026-11-24: Four more guide pages
- New guides (the `article` page type, with FAQ data, sitemap and `llms.txt` entries, linked from the footer group "Guides"): `/what-is-pos-software`, `/barcode-system-for-your-shop`, `/how-to-count-stock-in-a-shop` and, in Roman Urdu (`lang: ur-Latn`), `/pos-software-kya-hai`. The site now has 31 extra pages.
- Why these: the "how to choose a POS", "POS vs register and Excel", FBR and load-shedding pages already existed, so these cover the beginner and how-to searches that were missing. ZAP POS is only mentioned where it really does the thing (barcode labels, expiry and low-stock warnings, stock recount/breakage entries, Excel import, offline billing).
- Not written: a guide on FBR rules, because the legal details need a careful check first; the existing `/fbr-invoicing` page stays the reference.
- Files: `landing-content.json` (pages and footer links). The published copy has no `pages` key, so these go live with the deploy.

## 2026-11-24: Three more industry pages
- New pages `/cosmetics-store-pos`, `/mobile-accessories-shop-pos` and `/hardware-store-pos` (same template as the other shop-type pages, each with its own title, description, problems, features and FAQ, so each also feeds FAQPage data, the sitemap and `llms.txt`). Linked from the footer group "For your shop". There are now ten shop-type pages in all (pharmacy, restaurant, supermarket, kiryana, bakery, clothing, shoe, cosmetics, mobile accessories, hardware).
- Copy only uses what the desktop app does today: expiry dates, sizes and colours, packs, barcode labels, supplier ledger, returns with credit notes, floor price, quick sale, FBR, offline billing. The accessories page says plainly that IMEI/serial tracking is not part of ZAP POS yet.
- Not added: city pages (Lahore, Karachi, ...). Without real local content they would be thin "doorway" pages that search engines penalise.
- Speed check: home page JS about 80 KB compressed, video loads only on click, fonts bundled, cache headers set; nothing needed fixing.
- Files: `landing-content.json` (the pages and the footer links). The published copy in Supabase has no `pages` key, so these go live with the deploy; no admin republish is needed.

## 2026-11-24: Contact point in the search data
- The Organization data in `index.html` now has a `contactPoint` (phone +92 339 0035603, email zappos.contact@gmail.com, Pakistan, English/Urdu). Both are the real values already published in the admin (`brand`), so search engines can show them. No address is added (the site address is still just "Pakistan"), no prices and no ratings.
- If the phone or email changes in the admin, change them in `index.html` too.
- Files: `index.html`, `CLAUDE.md`.

## 2026-11-24: LinkedIn company page wired into the site
- The ZAP POS LinkedIn company page now exists (`linkedin.com/company/zap-pos`, logo, banner, About, three posts). `links.social.linkedin` points to it (footer icon), and the Organization data in `index.html` has `sameAs` with it, so search and AI answers can tie the site to the page.
- The published copy in Supabase (`site_content`, `links.social.linkedin`) was set to the same address, because published values replace the built-in ones. Facebook, Instagram and X are still `#`.
- Files: `landing-content.json`, `index.html`.

## 2026-11-24: Stock transfer linked from the footer; correction about republishing
- Footer group "ZAP POS" links to `/branch-stock-transfer`, so every page reaches it by an internal link.
- Correction to the entries above: the published copy in Supabase (`site_content`) holds no `pages` and no `account.owner`, so the new/changed pages, the owner-console texts and the footer come from the built-in JSON and go live with the Vercel deploy. **No republish in the admin is needed** (checked 24 Nov 2026).

## 2026-11-24: SEO/AEO answers for stock transfer and the owner console
- Why: the facts page and the Roman-Urdu Q&A page (what search and AI answers quote) did not mention branch stock transfer or the owner console. Added two questions to each (`zap-pos-facts`, `pos-software-sawal-jawab` in `landing-content.json`); they also feed FAQPage data and `llms.txt`. **Republish Extra pages in the admin.**

## 2026-11-24: Help desk reads the shops' Support threads from ZAP POS
- Why: ZAP POS's Support screen already sends its threads to ZAP cloud (`zap_support`), but nothing in the admin read them, so a shop's message and photo went unseen and replies could not be sent. Now they can.
- Cloud (desktop repo `cloud/0007_support_admin.sql`, applied to Supabase): admin-only `admin_support_threads()`, `admin_support_thread(id)` (messages with photos), `admin_support_reply(id, body, status, msg_id)` (a reply is a `from_zap` message, so `zap_support` returns it to the shop's main PC at its next sync; same `msg_id` twice is kept once; status only open/solved). Not granted to anon; non-admins get an error.
- Admin → Help desk now has two tabs: "From ZAP POS" (new `admin/HelpThreads.jsx`: filter Needs a reply / Open / Solved, search, thread sheet with photos, reply, mark solved/open again, refresh every 60 s) and "From the website" (the old `help_requests` list, unchanged). CSS `.adm-thread/.adm-msg` at the end of `admin/admin.css`.
- Not checked: the new tab with a real thread and an admin login (there were no threads yet), and the reply showing in the app's Support screen.

## 2026-11-24: Branches page no longer says the owner view is coming
- Why: the owner console at /account has been live since 1.9.148; the page still marked it "Soon". `multi-branch-pos` in `landing-content.json`: stat, feature (no `soon`), solved line and FAQ now say it is live. **Republish Extra pages in the admin** for the live site.

## 2026-11-24: branch stock transfer (ZAP POS 1.9.149): owner console card and info page
- Why: ZAP POS 1.9.149 lets a manager send stock from one branch to another (numbered slip, receiver counts, short counts recorded). The owner should see these on the web, and the site must say so only now that it is true.
- Owner console (`account/OwnerConsole.jsx`): new `TransfersCard` from `my_transfers(30)` (desktop repo `cloud/0006_stock_transfers.sql`, tenant-scoped like `my_branches()`): number, from → to, units, status chip (On the way / Received / Received, n short / Sent back / Cancelled), updated. On a branch's view only that branch's transfers. A failure of this call never hides the sales; no transfers means no card. Chip `own-chip.mute` (+ dark twin) in `admin/admin.css`. Texts: `account.owner` (`transfers*`, `col*`, `tr*`).
- New page `/branch-stock-transfer` ("Stock transfer", after Branches) in `pages.items`; the multi-branch page's "Stock across branches (soon)" item became "Send stock between branches" plus a FAQ. The "all branches on one screen" item there is still marked soon although the owner console exists (left for the owner to decide). **Published content replaces arrays wholesale: republish the pages in Admin → Extra pages or the live site keeps the old text.**
- Not checked here: the card with real data in light/dark at 1366px and 390px (needs a signed-in owner with transfers).

## 2026-11-24: site addresses switched to zappos.pk
- Why: `zappos.pk` and `www.zappos.pk` show Valid Configuration in Vercel (www redirects with 308), so the search and share tags now point to the real domain.
- `index.html` (canonical, og:url, share image, JSON-LD ids/urls/logo) and `public/robots.txt` (sitemap line) use `https://zappos.pk`; the pre-render builds the sitemap and `llms.txt` from that address. `zappos-web.vercel.app` keeps working.
- Docs: ARCHITECTURE SEO note and CLAUDE.md updated.

## 2026-11-24: Terms of Use page
- Why: a Terms page was on the to-do list next to Privacy. Plain-language terms: licence (one active plan, counters per plan), data stays the shop's, payments recorded not processed, owner's responsibilities, support, limits (no claim that billing works without power), Pakistan law.
- `landing-content.json`: new page `terms` after `privacy` in `pages.items`. `components/Sections.jsx`: footer bottom row now links Privacy and Terms. Pre-rendered like the other pages (24 sitemap addresses).
- Owner decision (same day): no refunds once a licence is purchased; the price shown is final. Added as a "No refunds" section.
- Text is a plain draft with no prices or phone numbers: the owner (or a lawyer) should read it before the domain goes live.

## 2026-11-24: owner's page shows top sellers and low stock
- Why: owners with branches want to see what sells and what is running out in each one (approved preview).
- `account/OwnerConsole.jsx`: a branch's view adds "Top sellers today" (top 10 by amount, bars grow in) and "Running low" (Out / n left chips, first 8, "+n more"); "All branches" table adds a Stock column ("2 out · 3 low" or "All stocked"). Data comes from `my_branches()` → `branch.top` / `branch.stock` (desktop repo `cloud/0005`, applied to Supabase; sent by ZAP POS 1.9.148). Older main PCs send none: the cards are not shown and the column shows "–".
- Texts: new keys in `account.owner` (`colStock`, `topTitle`, `topEmpty`, `topNote`, `lowTitle`, `lowCount`, `lowEmpty`, `lowMore`, `outChip`, `leftChip`, `stockOk`). CSS: owner block in `admin/admin.css` (`.own-pair`, `.own-list`, `.own-bar`, `.own-chip` with dark twins; animations off with reduced motion).
- Checked with sample data (pretend sign-in, local dev server): desktop 1366 px light and dark, phone 390 px dark; fixed a phone overflow from long product names (list column `minmax(0, 1fr)`, names cut with "…"). No console errors.

## 2026-11-24: clothing and shoe shop pages
- Why: ZAP POS 1.9.147 (desktop) added sizes and colours, so the site now targets garment, boutique and shoe shops too.
- New extra pages in `landing-content.json` → `pages.items` (after Bakeries): `/clothing-store-pos` ("Know every size, in every colour.") and `/shoe-store-pos` ("Find size 9 in black before you check the store room."), each with stats receipt, short answer, problems, features, FAQ (clothing also has 4 setup steps). Copy only describes what 1.9.147 really does: stock/barcode/price per size and colour, renamable options, counter picker (sizes in shop/number order, sold-out crossed out), tags with old price crossed out, returns with a manager's approval and a credit note, branches on the owner's page, offline billing. No branch-to-branch stock transfer claimed (not built).
- Footer "For your shop" links both pages. `zap-pos-facts`: clothing and shoe shops added to who it's for, and a new FAQ "Does ZAP POS handle sizes and colours?" (reaches `llms.txt`).
- Published Supabase content has no `pages` or `footer.groups`, so the built-in JSON is what goes live; nothing to publish in the admin.
- Checked: build writes 22 pages + home, sitemap 23 addresses; clothing page at 1366 px (light) and 390 px (dark), shoe page at 390 px: no sideways scroll, no console errors.

## 2026-11-23: zappos.pk domain + SEO foundation (step 1)
- Domain: `zappos.pk` registered at PKNIC (2 years, to 2028-11-23, owner "Muneeb Akhtar (ZAP POS)", technical contact 273992), nameservers set to Vercel (`ns1.vercel-dns.com`, `ns2.vercel-dns.com`), added to the Vercel project `zappos-web`: `zappos.pk` = Production, `www.zappos.pk` = 308 redirect to it. Waiting for DNS to spread (Vercel showed "Invalid Configuration" at first).
- Head tags in `index.html`: title "ZAP POS | Best POS Software in Pakistan, Offline Billing", a 160-character description (no "free trial" wording: the owner has not decided it), canonical `https://zappos.pk/`, robots, theme colour, Open Graph + Twitter large-image tags, favicon links (ico, svg, 192 px png) and apple-touch icon.
- JSON-LD in `index.html`: Organization, WebSite and SoftwareApplication (Windows 10/11, BusinessApplication). No prices, ratings, phone, email or social links (placeholders; rule 2).
- New files in `public/`: `og-image.png` (1200x630, 270 KB), `favicon.ico`, `icon-192.png`, `apple-touch-icon.png`, `robots.txt` (allow all + sitemap), `sitemap.xml` (home page only). `/admin`, `/account`, `/invoice` stay out of search through their `X-Robots-Tag: noindex` header; they are not blocked in robots.txt so Google can see that header.
- Not done yet: shop-type and comparison pages, Urdu pages, switching the site's own links and the Supabase redirect addresses to zappos.pk (after the domain is live).
- Files: `index.html`, `public/*`, docs.

## 2026-11-23 (night): owner dashboard on /account/ (step 3 of the owner dashboard)
- A linked owner now gets the **owner console** (new `account/OwnerConsole.jsx`) instead of the single plan box: the admin panel's frame (top bar, sidebar "Owner console" with **My branches** and **Plan & invoices**, `PageBar`, `Stat`, `Area`, `Donut`, tables), phone first (owner approved the admin-panel look, asked for animations and phones).
- **All branches**: sales today (vs same weekday last week), bills (with cancelled), cash in drawers, refunds, discounts, branches online (synced in the last 10 min); 30-day sales line; today by branch ring (lakh amounts); branches table with a green pulsing "synced" / amber "internet off" pill, rows open the branch. **One branch**: same cards for that branch, its last sync, and a 7-day table. **No branch yet**: three steps to connect the main PC (Settings › Sign-in and PINs › ZAP cloud). Refreshes every minute. Data: `my_branches(35)`.
- The old plan, invoices and payments content is the **Plan & invoices** tab (`#plan`); views are kept in the address (`#all`, `#plan`, `#<branch id>`).
- Phone: stat cards two per row (first and last full width), chart dates every 5th day, smaller ring, tables become labelled cards (`data-label`), sidebar becomes branch chips. Animations: cards and rows rise in one after another, numbers count up, line draws, ring fills, "synced" dot pulses; all off with reduced motion.
- `Donut` parts take an optional `show` (how the value is written in the key); extra ring colours green/violet/pink. Removed the unused `account.hello`. New texts `account.owner`.
- Checked with sample data in headless Chrome: dark and light, 1366 and 390 px, all branches / one branch / no branch.
- Files: `account/OwnerConsole.jsx` (new), `account/AccountApp.jsx`, `admin/Charts.jsx`, `admin/admin.css` ("Owner console" block), `content/landing-content.json`, docs.

## 2026-11-23 (late): stable multi-tenancy
- Owner: "make multi tenant stable". Audit found one takeover path: a website sign-up was linked to any shop whose **mobile number** matched, so a stranger knowing a shop's number could sign up first and get its account, licence key and (with the dashboard) its sales.
- Fix (owner chose "you approve them"), schema §23: `link_signup()` links at once only by licence key or the lead's email; a phone-only match is stored as `leads.pending_user_id/pending_email/pending_at` and sees nothing (`my_account`, `my_licence`, `my_branches` return nothing). It links when the owner approves (`approve_signup(lead, approve)`, admins only) or when that person enters the shop's active licence key (`claim_shop(code)`, flood-limited; `zap_register_branch` tries it first, so ZAP POS setup keeps working for owners who registered with a new email). Only one sign-up can wait per shop. `my_signup_state()` tells the account page linked / pending / none.
- Branch tenant is now the **shop** (`zap_cloud.orgs.lead_id`), not a login, so fixing a link in Leads moves the branches with it. `zap_support` no longer reports another branch's message id as accepted.
- Admin: Leads shows a "Waiting approval" chip and filter, and a box in the lead with the sign-up's email, **Approve** and **Reject**; the dashboard's "Needs your attention" counts waiting sign-ups. Account page: "We're confirming your shop" + a licence-key box (texts `account.pending*`, `account.claim*`).
- Tested in rolled-back transactions: phone-only stranger sees nothing, can't self-approve, a made-up key fails; a second stranger gets nothing; the real owner with a new email links with their key and the stranger is removed; email and setup-key sign-ups link at once; a shop with an account refuses a phone sign-up; only admins approve.
- Files: `supabase/schema.sql` §23, `admin/Leads.jsx`, `admin/Dashboard.jsx`, `admin/admin.css`, `account/AccountApp.jsx`, `content/landing-content.json`, `CLAUDE.md` rule 1e, docs. Desktop repo: `cloud/0003_tenant_is_the_shop.sql`.

## 2026-11-23 (late): branch cloud + owner data in Supabase (step 1 of the owner dashboard)
- Applied the desktop repo's `cloud/0001_zap_cloud.sql` (schema `zap_cloud`, `zap_ingest`, `zap_support`) and new `cloud/0002_owner_dashboard.sql`: `zap_register_branch()` (signed-in owner + own active licence key → branch secret), trigger `plan_codes_follow_cloud` (cloud licence date always follows the newest active key, so a branch is never paused by a stale date), `my_branches(p_days)` (owner's own branches + daily totals). Tested for anon, two owners and an admin in a rolled-back transaction. Owner approved the dashboard design (admin-panel look, phone first, animations).
- Next: desktop app registers the main PC after setup; then the dashboard in `/account/`.

## 2026-11-23 (night): menu icons in the app's colours; Download button opens the Download page
- Owner: the menu icons should be in ZAP's own theme (picked style A of three previews: the colourful flat tiles of the ZAP POS app's Settings, white icon on a coloured rounded tile, same in light and dark; `.nav-tile.t0`–`t5`, colours from the desktop app's `Gloss.TileColours`). Only the icons changed.
- Owner: "Download" appeared twice (menu item + blue button). The menu item is removed, and the blue navbar **Download** button now opens `/download` (tracked as `download-page`, "Opened the Download page" in Analytics) instead of starting the installer. The hero and final section's "Download for Windows" buttons still download directly. Published `nav` updated to match.
- Files: `components/Sections.jsx`, `content/landing-content.json`, `styles.css`, `admin/Analytics.jsx`, docs.

## 2026-11-23 (night): Branches page and a compact top menu
- Owner: multi-branch is the major selling point and must be visible at the top. New page `/multi-branch-pos` ("Branches"): what works today (a main PC per branch that bills on its own, invoice series per branch, counters per branch, tax/FBR per branch, per-branch pricing) and, marked **Coming soon**, the owner's all-branches view and stock across branches (they need `zap_cloud` sync in Supabase and the owner dashboard, not built yet). New feature flag `soon` on page features (dashed card + yellow handwritten "Coming soon" label from `pages.soonLabel`).
- Top menu (owner showed the competitor's short menu with icons): now **Home · How it works · Branches · FBR · Plans · Download**, each with a small brand-blue icon (`nav[].icon`). Home is always first (on the home page it scrolls to the top and is shown as current). "Watch demo" and "FAQ" moved to the footer. Labels never wrap (`white-space: nowrap`), the pill is up to 1180 px wide, and the menu folds into ☰ below 1100 px (was 900 px). Fix: "Portal login" (phones only) no longer shows in the desktop menu. The published content's `nav` was updated to match.
- Files: `components/Sections.jsx` (Navbar), `components/InfoPage.jsx` (`soon`), `App.jsx`, `content/landing-content.json`, `styles.css`, `admin/sections.js`, docs.

## 2026-11-23 (night): "Home" link in the menu on extra pages
- Owner request: a Home button so visitors can get back to the main page from any extra page. On inner pages the menu starts with a blue "‹ Home" link (`Navbar` prop `homeLabel`, text in `pages.homeLabel`); the logo and breadcrumb also lead home. Not shown on the home page itself. On phones it is the first item in the menu.
- Files: `components/Sections.jsx`, `App.jsx`, `content/landing-content.json`, `styles.css` (`.nav-home`), `admin/sections.js`, docs.

## 2026-11-23 (night, AEO/GEO): answers that search and AI tools can quote
- Owner asked for AEO and GEO. Added:
  - `dist/llms.txt` (generated by `scripts/prerender.mjs`): the brand, the fact sheet's short answer and sections, and every page with its description, for AI tools.
  - `/zap-pos-facts` "ZAP POS at a glance": quotable facts (what it is, who it's for, what it does, how it keeps billing, **what it doesn't do yet**, plans), quick facts stickers and FAQ.
  - `shortAnswer` on guides and the fact sheet: a 2–3 sentence answer on a paper slip right under the hero (`.ip-short`), label from `pages.shortLabel` or the page's `shortLabel`.
  - `/pos-software-sawal-jawab`: nine Roman Urdu questions and answers (`lang: "ur-Latn"`, written into that page's `<html lang>` by the prerender).
  - Footer "Guides" column links both new pages.
- Files: `components/InfoPage.jsx`, `content/landing-content.json`, `styles.css`, `scripts/prerender.mjs`, `admin/sections.js`, docs.

## 2026-11-23 (night, last): six more pages + Privacy
- Owner: finish all pages on the Vercel address before moving to zappos.pk. New items in `pages`, each checked against the desktop app's docs: `/how-it-works` (main PC, counters, printers, cloud; four setup steps), `/offline-billing` (no internet to bill, counters bill for hours without the main PC, offline numbers and reserved invoice blocks, exactly-once sync, peer stock, licence offline, managers can't log in offline), `/multi-counter-pos` (live stock in seconds, no overselling, PIN logins, approvals, hide earnings/costs, drawer per shift), `/pos-hardware` (80/58 mm receipt printers USB or network, kitchen printers with backup, USB scanners, label sizes incl. weighing scale, drawer opened by the printer, Settings device check), `/about` (article) and `/privacy` (article: anonymous visit counts, demo form, account, what the app sends to the cloud and at setup, FBR, Vercel/Supabase, how to ask about data). Privacy text describes current practice; the owner should confirm it.
- Footer: "ZAP POS" column now links these pages; "Help" adds Our story and FAQ; bottom "Privacy" links to `/privacy` ("Terms" removed: there is no terms page). Top menu first item now `/how-it-works` (also in the published content).
- Still not written: an "All branches" page (needs the owner dashboard and the cloud sync applied in Supabase), clothing/shoe pages (need size/colour variants), a Terms page (needs the owner's terms).
- Files: `content/landing-content.json`, `components/Sections.jsx` (footer legal link), docs.

## 2026-11-23 (later night): guide articles for ranking
- Owner: "for ranking". Three guides in the `pages` key, written to answer what shop owners search and AI tools quote, without competitor names or invented numbers: `/best-pos-software-pakistan` (ten questions to ask before buying any POS, then an honest "where ZAP POS fits", naming what is still missing), `/pos-vs-register-excel`, `/billing-during-load-shedding` (power cut vs internet drop, what to put on a UPS; no claim of billing without power).
- Template: new `article` block in `InfoPage.jsx` (`article[{h, p[]}]`, readable column, CSS `.ip-article`), plus `published` date. Prerender adds an `Article` JSON-LD item for pages with an article.
- Related links now show up to 6 other pages, starting after the current one, so internal links spread across the site. Footer gets a "Guides" column (`.footer-top` 1.4fr + 5 columns).
- Found while starting the owner dashboard: the `zap_cloud` schema and `public.zap_ingest()` from the desktop repo's `cloud/0001_zap_cloud.sql` are **not applied** in Supabase, so branches don't sync to the cloud yet. Must be applied before an owner dashboard.
- Files: `components/InfoPage.jsx`, `content/landing-content.json`, `styles.css`, `scripts/prerender.mjs`, `admin/sections.js`, docs.

## 2026-11-23 (late night): shop-type pages + top menu — on branch `shop-pages` for review
- Five new pages in the `pages` key, written only from what the desktop app really does (checked against its CHANGELOG): `/pharmacy-pos` (expiry blocking ZP017, 30-day expiry list, strip/box packs, lowest allowed price, suppliers, FBR), `/restaurant-pos` (tables, takeaway, delivery, kitchen stations with backup printers, tax by payment method, cancelled orders, offline counters, after-midnight = next day), `/supermarket-pos` (live stock across counters, packs, bulk price, own barcodes and scale labels, add stock by scanning, counters sharing sales while the main PC is off), `/kiryana-store-pos` (fast billing, quick sale, low stock, shifts, supplier ledger) and `/bakery-pos` (sold by weight, expiry, packs, labels). Single-segment, keyword addresses so the existing `/:slug` rewrite serves them.
- **Not written yet, on purpose:** clothing and shoe pages. They need size/colour variants, which the app does not have yet (gap to build first).
- Footer: new "For your shop" column (`footer.groups`); `.footer-top` is now 1.6fr + 4 columns.
- Top menu (`nav`), also changed in the live published content on the owner's OK: How it works · Watch demo · FBR · Plans · Download · FAQ.
- Files: `content/landing-content.json`, `styles.css` (`.footer-top`), docs.

## 2026-11-23 (night): extra pages, batch 1 (FBR invoicing, Plans, Get ZAP POS) — on branch `seo-pages` for review
- Owner request: a multi-page site like the competitor's, with ZAP POS's own page names, built deeply for SEO. First three pages: `/fbr-invoicing` (FBR/PRA invoicing is already in the desktop app since 1.9.86; copy follows what it really does), `/plans` (the Pricing section plus "in every plan" and plan FAQ) and `/download` (installer box with version/size, what you get, four setup steps, what you need, FAQ). All text in the new `pages` content key (admin tab "Extra pages").
- One template, `components/InfoPage.jsx`, in ZAP's own look (owner: not the competitor's design): breadcrumb + h1 with the yellow squiggle, the page's facts printed on a paper receipt (`stats`), problems as taped sticky notes with a handwritten scribble, feature cards, steps as paper tickets, needs as stickers, the FAQ as a WhatsApp chat (all answers in the HTML), links to the other pages, then the home page's night section (`FinalCta`) with the page's own title and text. Each block shows only when filled.
- Routing: `main.jsx` passes `location.pathname` to `App` (`path`); an address matching a page's `slug` renders that page with the same navbar (section links go back to `/#…` on inner pages), footer, WhatsApp button and demo form.
- `scripts/prerender.mjs` now writes `dist/<slug>/index.html` for every page with its own title, description, canonical, Open Graph/Twitter text and JSON-LD (WebPage, BreadcrumbList, FAQPage), and generates `dist/sitemap.xml` (home + pages; the site address is read from the canonical in `index.html`). `public/sitemap.xml` removed. `vercel.json`: one rewrite `/:slug` → `/:slug/index.html` (admin/account/invoice/assets/media excluded).
- Footer: the old link columns and "Popular searches" chips pointed to `#` (dead links); replaced by `footer.groups` (title + links with real addresses). Removed `footer.columns`, `footer.searchesTitle`, `footer.searches`, `footer.downloadLink` and their CSS/labels. The published content still holds the old fields; they are no longer read.
- Checked in headless Chrome: dark and light, 1366 and 390 px, no console errors, no sideways scroll.
- Files: `components/InfoPage.jsx` (new), `App.jsx`, `main.jsx`, `entry-server.jsx`, `components/Sections.jsx` (Navbar `home`, Footer), `content/landing-content.json` (`pages`, `footer.groups`), `admin/sections.js`, `styles.css` ("Inner pages" block, 900/720 px rules, hover block, dark twins), `scripts/prerender.mjs`, `vercel.json`, `public/sitemap.xml` (removed), docs.

## 2026-11-23 (evening): search/share addresses pointed at the Vercel address for now
- Owner request: until `zappos.pk` answers (DNS still spreading), the canonical link, `og:url`, share image, Twitter image, JSON-LD addresses, `robots.txt` sitemap line and `sitemap.xml` use `https://zappos-web.vercel.app` so share previews work today. **Temporary:** when `zappos.pk` is live, replace that host with `https://zappos.pk` in `index.html`, `public/robots.txt` and `public/sitemap.xml` (one search-and-replace), rebuild and push, so Google only ever indexes the real domain.
- Files: `index.html`, `public/robots.txt`, `public/sitemap.xml`, docs.

## 2026-11-23 (later): SEO step 2, the landing page is pre-rendered into the HTML
- Why: the page was drawn only in the browser, so Google's first pass and AI crawlers that do not run JavaScript saw an empty page. Now `dist/index.html` already holds the whole landing page text (about 70 KB of HTML), made at build time from the **published** content (Supabase), so placeholders are not what crawlers read.
- How: `npm run build` runs `vite build`, a server build of `src/entry-server.jsx`, then `scripts/prerender.mjs` (see ARCHITECTURE §7 "SEO"). The browser hydrates the HTML (`main.jsx`), so visitors see no difference.
- Code changes for hydration: `App` takes `initialContent`; the `#demo` check and the theme button no longer read `document`/`location` while rendering.
- Tested in headless Chrome (desktop 1366 and phone 390 widths: same look, hero untouched), no console errors on first visit, with an old saved content copy, and with the light theme saved (button label correct). A change published in the admin reaches crawlers after the next deploy.
- Files: `scripts/prerender.mjs`, `src/entry-server.jsx` (new), `src/main.jsx`, `src/App.jsx`, `src/components/Sections.jsx`, `package.json` (build script), `.gitignore` (`.ssr/`), docs.

## 2026-11-22 (night, 5): `my_licence()` for the ZAP POS "Log in" page
- Owner request: an owner who already registered logs in from the ZAP POS setup instead of registering again. New function `my_licence()` (signed-in users only, not anon): the newest licence key made for the lead linked to the logged-in account, `{code, status, paid_until}`, or null. Only the owner's own key. Applied live as migration `my_licence` and added to `supabase/schema.sql` (§22). Tested with a throw-away user (null with no key, the key once made, null for another user), rolled back.
- Files: `supabase/schema.sql`, docs.

## 2026-11-22 (night, 4): leads from the ZAP POS setup (key step, "asked for a key")
- Owner request: when someone reaches the licence-key page of the ZAP POS setup, or presses "WhatsApp me for a key", the lead must show in Admin → Leads so the owner can follow up and set the status by hand. New column `leads.setup_stage` (`registered` → `at_key` → `asked_key` → `key_sent`, only ever forward) and anon RPC `setup_progress(name, phone, email, shop, stage)` (flood-limited through the `leads_limit` trigger, finds the lead by email, else mobile number, else creates it with source "ZAP POS setup", adds a dated line to Notes, never changes `status` except Lost → New when the person comes back). Making a key for a lead in Admin → Plans sets `key_sent` by itself (trigger `plan_codes_mark_sent`).
- Admin: a stage chip on each lead row ("At key step", "Asked for a key" in solid blue, "Key sent" in green), filters "Asked for a key" and "Waiting for a key", and a dashboard alert "N shops asked for a licence key" (opens that filter).
- Tested live as anon: one lead from three calls, stage only forward, `key_sent` refused from outside, anon can't read `leads`, signed-in non-admins can't call the function.
- Files: `supabase/schema.sql` (§21, also applied live as migration `setup_progress_leads`), `admin/Leads.jsx`, `admin/Dashboard.jsx`, `admin/admin.css`, docs.

## 2026-11-22 (night, 3): floating WhatsApp button
- Owner request: a WhatsApp button that stays on the right while the page scrolls. A round green button (the WhatsApp green already used by the FAQ) is fixed at the bottom-right of the landing page; on mouse devices it grows to show "Chat with us on WhatsApp" on hover. It opens the WhatsApp link in a new tab and is counted in Analytics as "WhatsApp". It stays hidden until a real WhatsApp link is set. Works in light and dark, 390 px (smaller, 14 px from the edge), no sideways scroll.
- Content key `whatsappButton.label` (Admin → Links, last field; an empty label hides the button).
- Files: `components/WhatsAppFloat.jsx` (new), `App.jsx`, `content/landing-content.json`, `styles.css` ("WhatsApp floating button" block, 720 px rule, label grow in the hover block), `admin/sections.js`.

## 2026-11-22 (night, 2): WhatsApp link set on the live site
- Owner request: the site's WhatsApp buttons (FAQ, footer, demo form, `/account/` "Pay or renew") pointed to `#`. The published content's `links.whatsapp` is now `https://wa.me/923390035603?text=…` (the owner's number already shown as `brand.phone`, with a short Roman Urdu starter message). Changed directly in the published `site_content` row, not in code; the built-in default in `landing-content.json` stays a placeholder. To change it later: Admin → Links → "WhatsApp link" → Publish.

## 2026-11-22 (night): demo video section on the landing page
- New section **"See ZAP POS in one minute"** (`#video`, menu item "Watch demo") between "A day at the counter" and the multi-counter demo. A 16:9 frame shows the poster with a yellow play button; tapping it plays the 62-second demo (real ZAP POS screens in the new clean look, music, English/Roman Urdu captions, ZAPPOS.pk at the end). The video file is only downloaded after the tap. Under it: three tick chips and a "Book a free demo" button. Works in light and dark, no sideways scroll at 390 px.
- Content in the new `video` key (admin tab "Demo video"); `src` empty hides the section. Files: `public/media/zap-pos-demo.mp4` (1280x720, about 5.4 MB, H.264 + AAC, faststart) and `zap-pos-demo-poster.jpg`. No voiceover yet; when one exists, make a new mp4 and replace the file.
- Analytics: clicks on play are counted as "Played the demo video" (`demo-video-play`).
- Files: `components/DemoVideo.jsx` (new), `components/Icons.jsx` (`play`), `App.jsx`, `content/landing-content.json` (`video`, nav "Watch demo"), `styles.css` ("Demo video" block, 720 px rules, hover scale in the hover block), `admin/sections.js`, `admin/Analytics.jsx`, `public/media/*`.

## 2026-11-22 (later): publishing a release no longer fails with "row-level security policy"
- Uploading a release part failed ("Upload failed: new row violates row-level security policy"): the admin page uploads with `upsert`, and Supabase then also needs a SELECT rule on `storage.objects`; only insert and update existed for the `releases` bucket. Added the admin-only policy "Admins read releases" (the bucket stays public for downloads). Applied to the live project (migration `releases_admin_select_policy`) and added to `supabase/schema.sql` section 12.
- Also found: the Edge Function secret `PLAN_SIGNING_KEY` had never been set (Releases and Plans both need it); the owner added it from `ZAP-plan-signing-key.txt`.

## 2026-11-22: put a version on the website from the admin panel
- **Releases now also updates the website's Download button.** Publishing a version for all shops has a switch "Also put it on the website's Download button" (on by default; hidden for a one-shop trial). A new "Website download" card shows the version the site offers (read from GitHub), the newest version for all shops, and a "Put x.y.z on the website" button when they differ. No more GitHub web page: the admin does it.
- How: the edge function `publish-installer` (signed-in admins only, `verify_jwt`) checks the version is published to every shop, then starts the GitHub workflow `.github/workflows/publish-installer.yml` with the version, SHA-256 and the public storage folder. The workflow downloads the uploaded 40 MB parts from the public `releases` bucket (the folder must be ZAP's own project), joins them, checks the SHA-256, and publishes a GitHub release `vX.Y.Z` titled "ZapPos Setup" with `ZAP-POS-Setup.exe` (marked latest), which `lib/release.js` and the buttons already serve. No big upload passes through an edge function.
- One-time setup (needed before the first use): a fine-grained GitHub token for the ZAP-POS repository only, permission "Actions: Read and write", saved as the Supabase Edge Function secret `GITHUB_DISPATCH_TOKEN`. The token never reaches the browser. Without it the button says so.
- Files: `src/admin/Releases.jsx`, `supabase/functions/publish-installer/index.ts`, `.github/workflows/publish-installer.yml`.

## 2026-11-21 (night, 2): the button goes back to normal when the person comes back
- A page is never told that a download finished, was cancelled or paused, so "Downloading…" now ends as soon as the person returns to the page (window focus, a tap or a key press, after a 1.5 s grace so the download box opening does not count), and at the latest after 25 s. Files: `components/DownloadLink.jsx`.

## 2026-11-21 (night): "Starting download…" then "Downloading…"
- The Download buttons now go Starting download… (spinner) → Downloading… (download icon) → back to normal after 25 s. A web page is never told when a browser really starts a download (GitHub's server does not allow the page to watch it), so "Downloading…" appears as soon as the browser reacts (the page loses focus when the download box or save window opens) or after 5 seconds, whichever comes first. It is a best guess, not a measured progress.
- Files: `components/DownloadLink.jsx` (props `startText`, `doneText`), `components/Sections.jsx`.

## 2026-11-21 (evening): Download buttons say "Starting download…"
- GitHub sends the browser on to its download server first, so the "save" box can take a few seconds to appear and the page looked frozen. The buttons now show a small spinner and "Starting download…" for 12 seconds after a tap (new `components/DownloadLink.jsx`, used by navbar, hero, final call-to-action and `/account/`). The file still comes from GitHub; the wait itself cannot be shortened. Light and dark, 1366 and 390 px, no sideways scroll; spinner stops moving with reduced-motion.
- Files: `components/DownloadLink.jsx` (new), `Hero.jsx`, `Sections.jsx`, `account/AccountApp.jsx`, `styles.css` (`.dl-spin`).

## 2026-11-21 (later): every Download button works even without the GitHub lookup
- All four Windows download buttons (navbar, hero, final call-to-action, `/account/`) plus the footer "Download" link now always have a working address: the release's exact file when GitHub answers, otherwise GitHub's `releases/latest/download/ZAP-POS-Setup.exe` for `links.githubRepo`. Before, a blocked or rate-limited lookup (many shops share one internet address) left the buttons on `#`. The version line still shows only when the lookup works. A link typed in the admin still wins.
- New `footer.downloadLink` (the footer link text that downloads; default "Download"). Keep the release file named `ZAP-POS-Setup.exe`.
- Files: `lib/release.js` (`installerLink`), `components/Sections.jsx` (Footer), `content/landing-content.json`, `admin/sections.js`.

## 2026-11-21: Download button gets the real ZAP POS installer
- The Download buttons (navbar, hero, final CTA, `/account/`) now point to the newest **GitHub release** of `links.githubRepo` (default `Muneeb-akhtar/ZAP-POS`): the page asks `api.github.com/repos/<repo>/releases/latest`, takes the first `.exe` asset and shows "Windows 10 or 11, 64-bit · Version x · N MB" under the hero buttons (`hero.downloadNote`). Why: the installer is about 80 MB, over Supabase's 50 MB file limit and its 5 GB/month free data; GitHub has no such limit, resumes broken downloads and needs no server.
- Safe before anything is published: with no release (or GitHub unreachable) the buttons keep the old link (`links.windowsInstaller`, `#`) and no version line shows. A link typed in admin → Links → Windows installer link still wins.
- New versions: draft a release on GitHub, tag `vX.Y.Z`, attach the exe named `ZAP-POS-Setup.exe`, publish. The site updates by itself (no deploy). Automatic updates inside shops still use admin → Releases (Supabase), a separate flow.
- Files: `src/lib/release.js` (new), `App.jsx`, `components/Hero.jsx`, `account/AccountApp.jsx`, `content/landing-content.json` (`links.githubRepo`, `hero.downloadNote`), `admin/sections.js`, `styles.css` (`.dl-note`), `vercel.json` (CSP `connect-src` adds `https://api.github.com`).

## 2026-11-20: Richer dark theme ("Dark glow")
- Dark only: soft blue/violet light behind the page (landing and admin), glass cards with a light edge, a blue-to-cyan line on top of stat tiles and gradient numbers, glowing selected menu item. No new motion. Owner approved a preview first.
- Files: end of `src/admin/admin.css` and `src/styles.css` (blocks named "Dark glow").

## 2026-11-20: Dark theme is the default
- Website, `/admin/`, `/account/` and `/invoice/` open in the dark theme unless the visitor chose light with the toggle (the device's light/dark setting is no longer followed). Why: owner wants the dark look everywhere.
- Files: the four `index.html` theme scripts, `src/components/Sections.jsx` (`useTheme`), `docs/ARCHITECTURE.md`.

## 2026-11-20: ZAP POS setup uses the licence key and makes the owner's account
- **Supabase (schema §20, applied and tested):** `licence_lookup(code)` (anon, flood-limited 30/3000 an hour): the shop, owner, plan and whether it already has an account, for the exact key text only. `link_signup()` now links a sign-up that carries `plan_code` (from the POS setup screen) to that key's shop first, whatever email or phone was typed; `ZAP_ACCOUNT_EXISTS` still stops a second account for a shop. Tested (rolled back): lookup, wrong key, sign-up with another email linked by key.
- Why: ZAP POS 1.9.85 asks for the licence key first, then creates the owner's account (email + password + PIN); the same email and password log in on the website `/account` page.
- Files: `supabase/schema.sql`, docs.

## 2026-11-20: Invoices you can send to clients
- **Admin → Bills is now an invoice maker:** several lines per invoice (item, qty, price) with quick-add items, discount, tax %, live total; numbers show as INV-1006 / EST-1003 (old bills keep their number). **Invoice details** (business name, your name, phone, email, address, how to pay) print on every invoice. Viewing an invoice shows exactly what the client sees, with Send on WhatsApp (message includes the private link), Email, Copy link, Download PDF and a link on/off switch; `sent_at` records the first send.
- **Client page `/invoice/?t=…`** (no login): the invoice, Download PDF (print), and Upload payment screenshot, which marks the bill "Proof received" in the admin. A PAID stamp appears once settled. Paper-white in both themes; checked at 1366 and 390 px, light and dark, no sideways scroll.
- **Account page:** a "Your invoices" table with View links.
- **Supabase (schema §19, applied and tested):** `bills.items/discount/tax_pct/share_token/share_on/sent_at`, trigger `bills_total` computes the amount from the lines, `invoice_settings`, `invoice_view()` and `invoice_proof()` (anon, flood-limited), storage policy for `bill-proofs/shared/<token>/`, `my_account()` returns `invoices`. Tested: totals, wrong token, cancelled bill, anon can't read `bills`.
- Removed the old `.adm-print` bill styles (replaced by `invoice.css`).
- Files: `supabase/schema.sql`, `src/zappos-web/invoice/index.html`, `src/zappos-web/src/invoice/*`, `src/admin/Bills.jsx`, `src/admin/admin.css`, `src/admin/sections.js`, `src/account/AccountApp.jsx`, `src/content/landing-content.json`, `vite.config.js`, `vercel.json`, docs.

## 2026-11-20: Security review (website, admin, Supabase)
- **Flood protection** (schema §18, applied): the public entry points (demo form `submit_lead`, `send_help_request`, `report_release`) could be called without limit. Triggers on `leads` (insert and update), `help_requests` and `release_installs` now count visitors' (role anon) requests per sender address (stored only as a sha256, kept one hour, `rate_limits`, no API access) and in all: leads 5/200 per hour, help 10/300, version reports 60/2000. Over the limit: refused with "Too many requests", nothing stored. Admins are never limited. Tested with 12 requests from one address: 10 stored, 2 refused.
- **Security headers** (`vercel.json`): every page sends `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Strict-Transport-Security` (2 years) and a `Permissions-Policy` (no camera, microphone, location, payment). `/admin` and `/account` also send `X-Frame-Options: DENY` and a Content-Security-Policy: own scripts only (plus the inline theme script by its sha256: **if that script in an index.html changes, update its hash in vercel.json**), Supabase as the only outside connection, no framing, no plugins. Checked in Chrome: no CSP errors.
- Supabase security advisor: no table without row-level security. Its remaining warnings are the intended public functions (each checks the caller) and "leaked password protection" (turn on in the dashboard: Authentication → Passwords).
- Files: `supabase/schema.sql`, `src/zappos-web/vercel.json`, docs.

## 2026-11-20: Top bar fits every screen
- On the owner's laptop (about 1280 px wide at his zoom) the last quick link was cut off. The quick links are tighter, "View site" moved to an icon button on the right, link icons hide below 1440 px and the links hide below 1180 px (all pages stay in the sidebar). Checked at 1100, 1280, 1366, 1536 and 1920 px: nothing overflows. Stat cards fit six in a row from about 1280 px; page-bar buttons stay right-aligned when they wrap.
- Files: `src/admin/AdminApp.jsx`, `src/admin/admin.css`, docs.

## 2026-11-20: Top bar and background tweaks (owner request)
- Background: the yellow glow is gone (second blob is now a pale sky blue, `--blob-sky`).
- Top bar: "ZAP POS Admin" stays on one line at the left; the owner chip on the right is replaced by a **Log out** button (theme toggle kept); the quick-links pill scrolls instead of squeezing the brand.
- The ZAP logo in the top bar zaps once every 2 minutes (about 3 s: the bolt turns yellow with a soft glow and a small tilt; `admLogo`, `admBolt`; off with reduced motion).
- Sidebar menu gets a thin blue scrollbar; the date-range buttons don't wrap on phones; on phones the sidebar profile card is hidden (Log out is in the top bar).
- Files: `src/admin/AdminApp.jsx`, `src/admin/admin.css`, docs.

## 2026-11-20: Earnings page
- Owner asked for one place to see all earnings and every customer ranked by what they paid. New **Earnings** page (menu after Payments, and in the top bar): total earned (all time / this year / last 12 months / this month), this month vs last, paying customers (with an account), average per customer, top customer, best month; "Earned per month" line chart; customers ranked by total paid (gold/silver/bronze for the top three) with account status, payments, settled bills, paying since, total and share of earnings; filter by account, search, CSV export; a row opens the lead. Money in = payments + settled bills, shown in separate columns.
- Fix: the line chart (`Area`) could stop part-way in Chrome (dash animation + non-scaling stroke); it now reveals with a clip-path.
- Files: `src/admin/Earnings.jsx`, `src/admin/AdminApp.jsx`, `src/admin/Charts.jsx`, `src/admin/admin.css`, docs.

## 2026-11-20: Bills, Team, Help desk and System health pages
- The owner asked for the same features as the reference admin, under ZAP's own names: Merchant documents → **Bills** (bills and estimates, numbered BIL-/EST-, payment-proof upload, Open now / Coming up / Late 30+ days / Collected / Average a month / Bills open cards, tabs, date range, customer filter, search, Settle, Make bill, print or save PDF, send on WhatsApp, Cancel), Users → **Team** (add/remove admins by email), Support → **Help desk** (requests from shops with status, priority, notes, call/WhatsApp), Database status → **System health** (database size, rows per table, storage, shops' versions). The sidebar follows the reference order.
- Schema §14–17: `bills` (+ `bills_no_seq`, bucket `bill-proofs`), `admin_team()`, `add_admin()`, `remove_admin()`, `help_requests` + `send_help_request()`, `admin_health()`. Checked as anon (can only send a help request), non-admin and admin. Applied to Supabase.
- Files: `supabase/schema.sql`, `src/admin/Bills.jsx`, `Team.jsx`, `HelpDesk.jsx`, `Health.jsx`, `AdminApp.jsx`, `admin.css`, `src/components/Icons.jsx` (`id` icon), docs.

## 2026-11-20: Admin layout restructured (owner's reference layout)
- New structure, same colours and glass: a top bar across the page (logo, quick links in a pill, the signed-in owner); the sidebar gets an "Admin console" badge, small capital labels, the open page as a blue pill with a chevron, and a profile card with Log out at the bottom (theme toggle moved to the top bar); page headers get an icon tile, a big title with the yellow squiggle and a small capital line (`PageBar icon`); stat cards: icon tile, change badge, big number, small capital label (`Stat`); filter bars are one glass card with segmented chips; tables get small capital headings and a "Showing N · Live from Supabase" foot (`TableFoot`). Dashboard gains "Active licence keys" and "New leads" cards (6 in a row).
- Files: `src/admin/AdminApp.jsx`, `src/admin/ui.jsx`, `src/admin/Charts.jsx`, `src/admin/Dashboard.jsx`, `src/admin/Payments.jsx`, `src/admin/PlanCodes.jsx`, `src/admin/Releases.jsx`, `src/admin/Leads.jsx`, `src/admin/Analytics.jsx`, `src/admin/admin.css` (Layout block), docs.

## 2026-11-19: Admin look: website colours with glass
- The owner chose the website's colours (white, ZAP blue, electric yellow) with a glass effect. Every admin page: white ground with two faint slow-drifting blobs (blue, yellow), frosted glass cards, tables, page bar and sidebar; the open page is a blue pill with a yellow dot; page titles get the website's yellow squiggle (drawn once, `PageBar` in `ui.jsx`); stat icons on pale blue tiles; the money card ("Received this month", `Stat hero`) is solid blue with a yellow icon and badge; today's bar is yellow. Dark mode uses the website's navy.
- Animations (calm, once per page, off with reduced motion): numbers count up (`CountUp`), bars grow, the income line draws, the licence ring fills, pages rise in.
- Dashboard: "Income, last 6 months" line chart (`Area`) and "Licence keys" ring (`Donut`); title "Good evening, welcome back"; your initial in the sidebar.
- Files: `src/admin/admin.css` (look block before the mobile rules), `src/admin/Charts.jsx`, `src/admin/Dashboard.jsx`, `src/admin/AdminApp.jsx`, `src/admin/ui.jsx`, docs.

## 2026-11-19: Admin V15 look undone
- The owner didn't like the V15 glass look once it was live, so it is reverted (admin.css V15 block, `CountUp`/`Area`/`Donut`, Dashboard income and key cards, sidebar initial). New style options will be previewed before anything is built. Files: `src/admin/admin.css`, `src/admin/Charts.jsx`, `src/admin/Dashboard.jsx`, `src/admin/AdminApp.jsx`, docs.

## 2026-11-19: Plans page (licence keys)
- New **Plans** page in the admin: every licence key with its state (active, ending in ≤ 7 days, expired, replaced, revoked), filter chips, Copy / Renew / Revoke / Restore, and **New key**: pick the client, shop code, counters and a duration (1, 3, 6, 12 months or a date). A new key starts when the shop's current key ends, and replaces it (`plan_codes_replace` trigger). ZAP POS (1.9.79) fetches the newest key and revocations itself every 30 minutes through `licence_status()`, warns from 7 days before the end and locks the day after.
- Schema §13: `plan_codes.starts_on`, `status` (active/replaced/revoked), `changed_at`; admins may update status; `licence_status(p_branch, p_code)` answers only a caller holding one of that shop's keys. `make-plan-code` accepts `starts_on`.
- Files: `supabase/schema.sql`, `supabase/functions/make-plan-code/index.ts`, `src/admin/PlanCodes.jsx`, `src/admin/AdminApp.jsx`, `src/admin/admin.css`, docs.

## 2026-11-19: Admin sign-in fits small screens
- The sign-in box was taller than a laptop screen (or a zoomed-in browser) and its bottom was cut off. Tighter spacing, and on screens under 860 px tall a compact layout (no lock icon, smaller heading and fields). Files: `src/admin/admin.css`.

## 2026-11-19: Releases (automatic ZAP POS updates)
- Owner request: shops' PCs update ZAP POS by themselves. New admin page **Releases**: choose ZapPos.exe (the version is read from the file), write what's new, send to all shops or one shop first, Publish. The page hashes the file, gets it signed by the new edge function `sign-release` ("ZAPREL1|version|sha256", same secret key `PLAN_SIGNING_KEY` as plan codes), uploads it to the public bucket `releases` in 40 MB parts (Supabase's limit is 50 MB) and records it. "Stop sending" takes a version back. "x of y shops updated" comes from `release_installs`.
- **Supabase:** tables `releases` (admins only) and `release_installs` (admins read); `latest_release(p_branch)` and `report_release(p_branch, p_version)` callable without login (a shop's main PC asks them); storage bucket `releases` (public read, admin upload). Applied to the live project.
- ZAP POS (desktop repo, v1.9.78) downloads, checks the signature and installs it when ZAP POS is closed or on Update now.
- Files: `supabase/schema.sql` (§12), `supabase/functions/sign-release/index.ts`, `src/admin/Releases.jsx`, `src/admin/AdminApp.jsx`, `src/admin/admin.css`, `docs/ARCHITECTURE.md` (§8, §9), `CLAUDE.md`.

## 2026-11-19: Plan codes for ZAP POS (Customers → Plan code)
- Owner request: a proper way to give a shop the plan it bought (how many counters, paid until) without scripts. The admin makes a signed **plan code**; the shop owner pastes it into ZAP POS → Settings → Plan (works offline). Signing is ECDSA P-256 in a new Supabase edge function, so the secret key never reaches the browser or the repo; ZAP POS checks codes with the matching public key, so shops can't forge, edit or swap codes.
- **Supabase:** `leads.pos_branch_code`; new table `plan_codes` (admins read/insert only); edge function `make-plan-code` (admin-only, records each code, remembers the shop code). Secret `PLAN_SIGNING_KEY` must be set in Supabase → Edge Functions → Secrets. Applied to the live project.
- **Admin:** Customers rows get a **Plan code** button → `PlanCodeSheet` (shop code, counters, paid until; Copy / Send on WhatsApp; history of codes made).
- Files: `supabase/schema.sql` (§11), `supabase/functions/make-plan-code/index.ts`, `supabase/functions/make-plan-code/plancode.ts`, `src/admin/PlanCodes.jsx`, `src/admin/Payments.jsx`, `src/admin/AdminApp.jsx`, `src/admin/admin.css`, `docs/ARCHITECTURE.md` (§8, §9), `CLAUDE.md`.

## 2026-11-13: Customer accounts (sign up / log in) + who signed up vs who paid
- Owner request: shops that buy will sign up, so the owner can see who signed up and who paid. Sign-up on the website **and** in the POS app (same login); matched to leads **by email**.
- **New page `/account/`** (`account/index.html`, `src/account/main.jsx`, `src/account/AccountApp.jsx`): Log in / Sign up (name, mobile, shop, city, email, password) / Forgot password / set new password, and "My account": plan card (active until / expired on), Download, "Pay or renew on WhatsApp", payment history. Text in new JSON key `account` (admin tab "Customer account"). Landing "Log in" (`links.portal`) now points to `/account/`.
- **Supabase:** `leads` gets `email` (unique, case-insensitive), `user_id` (→ auth.users, unique), `signed_up_at`. Trigger `link_signup()` on `auth.users` links each new login to the lead with the same email, else the same mobile number, else creates a lead (source "Sign-up"); a shop that already has an account can't sign up twice. `my_account()` returns only the signed-in shop's plan and payments (customers get no table access). `submit_lead()` takes `p_email` and matches on email first, then mobile.
- **Demo form:** optional Email field (`leadForm.emailLabel`, `emailPlaceholder`).
- **Admin:** lead rows show "Account" (paid) / "Not paid" chips; new filters "Signed up, not paid" and "Has account" (`#leads/unpaid`, `#leads/account`); lead detail shows Email + Account; Email field in Add/Edit lead (duplicate email refused); Customers tab shows has/no account; Dashboard "Needs your attention" counts sign-ups that haven't paid; CSV adds Email, Signed up, Paid.
- Vite builds a third page; `vercel.json` rewrites `/account` and sends `noindex` for it.
- Files: `supabase/schema.sql` (§6 accounts columns, `submit_lead`, §10), `account/index.html`, `src/account/*`, `components/LeadForm.jsx`, `content/landing-content.json`, `admin/Leads.jsx`, `admin/Payments.jsx`, `admin/Dashboard.jsx`, `admin/biz.js`, `admin/sections.js`, `admin/admin.css`, `vite.config.js`, `vercel.json`, `CLAUDE.md`, `docs/ARCHITECTURE.md` (§1, §2, §8, §10).

## 2026-11-13: No duplicate leads, no double payments, one plan per shop
- Owner request: no duplicate client records, no "multi buying", no multi-tenant leaks.
- **Leads:** one lead per mobile number. New generated column `phone_key` (`phone_key()`: 0300-1234567, +92 300 1234567, 923001234567 → 03001234567) with a unique index. The demo form now calls `submit_lead()` instead of inserting: a repeat request updates the existing lead (fills empty fields, adds a dated note, Lost → New). Visitors lost direct insert on `leads`. Adding/editing a lead in the admin with a number another lead has is refused with that lead's name.
- **Payments:** new `starts_on` ("Covers from"). Monthly/yearly payments need it and a later `paid_until`; a shop's periods can never overlap (`payments_no_overlap`, btree_gist), so one plan at a time and no paying twice for the same days. Renewals auto-start on the current paid-until date. Same customer + date + amount + billing, or the same method + reference, can't be recorded twice. Database errors show plain-language messages.
- **Tenancy:** single owner; everything stays behind `is_admin()`. (Sign-ups stay on: see the customer accounts entry above.)
- Applied to the live Supabase project and tested (16 checks, rolled back). Security advisor fixes: trigger functions pinned `search_path = ''`; `is_admin()` no longer callable by anon; `submit_lead()` anon-only.
- Files: `supabase/schema.sql`, `components/LeadForm.jsx`, `admin/biz.js`, `admin/Leads.jsx`, `admin/Payments.jsx`, `CLAUDE.md` (rule 1e), `docs/ARCHITECTURE.md` (§2, §8, §9).

## 2026-11-13: Admin dashboard, leads, payments, analytics; .NET API removed
- **Dashboard** (first screen after login): visitors and demo requests this week (vs last week), money received this month (vs last month), customers; "Needs your attention" (new leads, call-backs due, overdue/upcoming renewals, website placeholders); visitors chart (30 days); latest leads; renewals; **website checklist** (placeholder phone/email/address, empty links and socials, placeholder reviews, unpublished content) with Fix buttons.
- **Leads**: "Book a free demo" requests from the website plus leads you add yourself (calls, walk-ins). Search, filter tabs with counts (Open, Call back today, New, Contacted, Demo booked, Customer, Lost, All), one-tap status, call-back date, private notes, Call / WhatsApp (pre-written greeting) buttons, edit, delete (blocked while the lead has payments), CSV export.
- **Payments**: record what each shop paid (cash, bank, JazzCash, Easypaisa, card), with plan, monthly/yearly/setup billing, branches, reference and "paid until". Amount and paid-until fill in from the plan price (per-branch plans × branches) until you type your own. Totals (this month, last month, this year, all time), received per month (12 months), by method, by plan, month filter, search, CSV export. Recording a payment marks the lead as Customer.
- **Customers & renewals**: every customer with plan, paid-until, status (Active / Due in N days / N days overdue), total paid, estimated monthly income; WhatsApp renewal reminder button.
- **Analytics** (7/30/90 days): visitors, visits, demo requests, conversion with change vs the previous period; visitors and requests per day; journey funnel (visited → saw pricing → clicked demo/WhatsApp/download → sent request → customer → paid); button clicks; devices; referrer sites; utm ad campaigns; leads by plan, city, source and outcome.
- **Landing page**: every "Book a demo" button (hero, pricing receipts with their plan pre-selected, final section) opens a demo request form (name, mobile, shop, city, plan, branches, message; phone validation, bot honeypot, success state; falls back to "message us on WhatsApp" if sending fails). `links.demo` is now `#demo`. Its text is the new `leadForm` JSON key (admin tab "Demo form").
- **Anonymous tracking** (`lib/track.js`): one visit per page load, clicks on `[data-track]` buttons, and "saw pricing". Stores a random browser id, device type, referrer site and utm campaign; no cookies, nothing personal. Skipped in dev, for bots, Do Not Track, and in any browser where the admin signed in.
- **Supabase**: new tables `leads` (visitors may only insert a few columns), `payments`, `events` (visitors may only insert), helper `is_admin()`, and `admin_stats(days)` (Pakistan-time daily stats). Tested on Postgres 16: anon can't read leads/events/payments or call stats, non-admins see nothing, leads with payments can't be deleted, re-running the script is safe.
- **Removed the unused .NET API** (`src/ZapPos.Api`, `ZapPos.sln`), the Vite `/api` proxy and wwwroot build output; `npm run build` now writes `dist/` (Vercel uses plain `npm run build`). `.gitignore`, `.claude/settings.json` (dotnet permissions, bin/obj/wwwroot denies) and README cleaned up.
- Fixed while testing: the admin's mobile layout overflowed (grid column sized by the nav strip); demo modal class renamed to `lead-modal` because the hero paragraph already uses `.lead`.
- Files: `supabase/schema.sql`, `src/App.jsx`, `src/lib/track.js` (new), `components/LeadForm.jsx` (new), `components/Hero.jsx`, `Pricing.jsx`, `Faq.jsx`, `Sections.jsx` (`data-track`), `components/Icons.jsx` (`grid`, `download`, `calendar`, `edit`), `styles.css` (demo form block), `content/landing-content.json` (`leadForm`, `links.demo`), `admin/AdminApp.jsx` (panel + routing), `admin/biz.js`, `admin/ui.jsx`, `admin/Charts.jsx`, `admin/Dashboard.jsx`, `admin/Leads.jsx`, `admin/Payments.jsx`, `admin/Analytics.jsx` (new), `admin/sections.js`, `admin/Fields.jsx`, `admin/admin.css`, `vite.config.js`, `vercel.json`, `.gitignore`, `.claude/settings.json`, `README.md`.

## 2026-11-13: Admin panel (Supabase)
- New admin panel at **`/admin/`** to edit everything on the landing page without touching code: brand & contact, links, top menu, hero text, ticker, day timeline, counter demo, hardware, pricing (plans, prices, compare table), reviews, FAQ, final section, footer. One admin (the owner). Matches the ZAP POS look, works in light/dark and on phones.
- Content is stored in **Supabase** (table `site_content`, one row `id = 'landing'`, column `data` jsonb). Login is Supabase Auth (email + password); Row Level Security lets anyone read but only users listed in `admins` write. SQL in `supabase/schema.sql`.
- Landing page now reads the published content straight from Supabase (REST, no SDK on the landing bundle), caches it in localStorage (`zap-content`) for instant repeat visits, and merges it over the bundled `landing-content.json` (so the page still works if Supabase is down or not configured, and new JSON fields show up automatically). The old `/api/landing` fetch and `VITE_API_URL` are no longer used by the page.
- Editor features: sidebar per section with unsaved-change dots, Publish (also Ctrl+S), Discard, "View site", unload warning, add/reorder/delete list items (2-step delete), icon pickers, ✓/–/text cells for the compare table, hints (e.g. yearly price = yearly total, shown to customers per month only), reset to built-in content.
- Vite builds two pages (`index.html`, `admin/index.html`); Vercel rewrites `/admin` and sends `noindex` for admin.
- New dependency: `@supabase/supabase-js` 2.45.4 (admin bundle only). New env vars: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` (template `src/zappos-web/.env.example`; `.gitignore` now keeps `.env.example`).
- Files: `src/zappos-web/admin/index.html`, `src/admin/{main.jsx,AdminApp.jsx,Fields.jsx,sections.js,admin.css}`, `src/lib/content.js`, `src/App.jsx`, `components/Icons.jsx` (`iconNames` export; `plus`, `logout`, `external`, `lock` icons), `components/Sections.jsx` (`ThemeToggle` exported for admin), `vite.config.js`, `vercel.json`, `package.json`, `package-lock.json`, `.env.example`, `supabase/schema.sql`, `.gitignore`.

## 2026-11-13: Pricing receipts level
- Receipts no longer tilt or sit at different heights: all three stand straight and stretch to equal height (paper is a flex column, `.rp-lines` grows), so headers, TOTAL lines, barcodes and buttons line up across plans. Descriptions reserve 3 lines and the price block reserves room for period + "billed yearly", so TOTAL lines and barcodes align in both Monthly and Yearly. Hover lifts a receipt 10px with a small zoom (scale 1.035). File: `styles.css`.

## 2026-11-13: Yearly total hidden
- Owner request: never show customers the big yearly total. Yearly view now shows only "Rs 2,499 /month" + "billed yearly" (no "· Rs 29,988"); compare table Yearly row shows only the per-month price. Files: `components/Pricing.jsx`.

## 2026-11-13: Fixed "save up to 30%" label
- Owner wants the toggle note to read "save up to 30% yearly". Added optional `pricing.saveLabel` (overrides the computed `bestSaving` text; remove it to go back to the computed value). Actual savings with current prices: Dukaan 28.6%, Brand 22.2%. Files: `content/landing-content.json`, `components/Pricing.jsx`.

## 2026-11-13: Monthly prices + yearly shown per month
- Monthly prices from owner: **Dukaan Rs 3,499/month**, **Brand Rs 8,999/branch/month**.
- Rs 2,499 / Rs 6,999 are the per-month prices **when billed yearly** (a yearly total of Rs 2,499 would be cheaper than one month). Stored as yearly totals: Dukaan `annual` 29,988, Brand `annual` 83,988 (per branch).
- Yearly view shows the per-month equivalent big ("Rs 2,499 /month") with "billed yearly · Rs 29,988" underneath; compare table Yearly row "Rs 2,499/month · Rs 29,988/yr". Saving note computes to "save up to 29% yearly" (Dukaan 29%, Brand 22%).
- Files: `content/landing-content.json`, `components/Pricing.jsx` (`perMonth`, `periodOf`, `priceText`), `styles.css` (`.billed`).

## 2026-11-13: Yearly prices + price rows in comparison (superseded)
- Rs 2,499 (Dukaan) and Rs 6,999/branch (Brand) are the **yearly** totals: shown as "Rs 2,499 /year" and "Rs 6,999 /branch/year". Monthly prices pending from the owner (`monthly: null` → receipt shows "On request" until set).
- Comparison table starts with a **Price** group: Monthly and Yearly rows for every plan; the row matching the toggle is highlighted.
- The "2 months free" note is now computed from the data ("save up to N% yearly", best saving across plans) and hidden when it can't be computed. Removed `pricing.annualLabel`.
- Files: `content/landing-content.json`, `components/Pricing.jsx` (`amountOf`, `periodOf`, `priceText`, `bestSaving`), `styles.css` (`.cmp-price`).

## 2026-11-13: Plans + comparison table audit
- Branch ranges no longer overlap: **Dukaan** 1 branch, **Brand** 1–3 branches (priced per branch), **Enterprise** 4+ branches (custom). Enterprise tag now "Premium brands · 4+ branches".
- Brand receipt adds "1–3 Branches, priced per branch" and "Everything in Dukaan". Enterprise receipt no longer repeats Brand features; it lists what it adds (central warehouse, on-site setup & training, custom reports, priority support, dedicated account manager), so it never looks weaker than Brand.
- Comparison table rebuilt to match the receipts exactly (19 rows): added LAN multi-PC, analytics & daily reports, fraud alerts & access control, custom reports, multi-branch cloud dashboard; renamed rows to the receipt wording; Support: Standard / Dedicated + onboarding / Priority + account manager.
- FAQ answer still said "Business plan" → "Brand plan".
- Receipt quantity column widened (26px → 36px) so "1–3" doesn't touch its label.
- Files: `content/landing-content.json`, `styles.css`.

## 2026-11-13: 12-hour times (Pakistani clock)
- All times on the page now use 12-hour format: timeline stops 9:00 AM, 1:30 PM, 3:00 PM, 6:00 PM, 11:00 PM (`day.stops[].time` is now e.g. "9:00 AM"; `Day.jsx` renders the AM/PM as a smaller `.ampm` label next to the big clock); offline card 3:00 PM / 3:52 PM / 4:10 PM; hero receipt 3:04 PM; FAQ chat timestamps "10:12 am".
- Files: `content/landing-content.json`, `components/Day.jsx`, `components/Hero.jsx`, `components/Faq.jsx`, `styles.css`.

## 2026-11-13: Enterprise plan details
- Enterprise receipt: tag "Premium brands · 3+ branches", description "For clothing chains, shoe brands and premium retail groups. Priced on your actual branch count.", CTA "Get a custom quote". Lines: 3+ Branches (priced per count), Everything in Brand, Mobile app + web portal, Central warehouse, Dedicated onboarding, Priority support, Account manager. Price stays "Custom". File: `content/landing-content.json`.

## 2026-11-13: Middle plan renamed "Brand"
- Owner preferred "Brand" over "Bazaar" (matches "Book a brand demo" / "built for growing brands"). `id` → `brand`; Enterprise line "Everything in Brand". File: `content/landing-content.json`.

## 2026-11-13: Middle plan renamed "Bazaar" + new details (name replaced same day)
- Plan "Business" → **"Bazaar"** (featured, "Most picked"): **Rs 6,999 per branch / month** (Rs 69,990 per branch / year). Lines: ∞ POS counters per branch, Multi-branch cloud dashboard, Live sales app (iOS + Android), Web portal (every branch), Server + unlimited LAN PCs, Cashier logins & roles, Real-time inter-branch stock, Fraud alerts & access control, Dedicated support & onboarding. Description: "Multi-branch cloud dashboard, mobile app & web portal. Built for retail chains and growing brands." CTA "Book a brand demo".
- New optional plan field `unit` (e.g. `"branch"`) → price suffix "/branch/month" (`Pricing.jsx`).
- Enterprise line "Everything in Bazaar"; compare table: Branches "Any (per branch)", Support "Dedicated + onboarding".
- Files: `content/landing-content.json`, `components/Pricing.jsx`.

## 2026-11-13: First plan renamed "Dukaan" + new details
- Plan "Solo" → **"Dukaan"** (own name, not a competitor's), tag "1 shop · 1 counter", description "Single location, single counter. Full offline billing, no internet needed."
- Receipt lines: 1 PC (server mode), Full offline billing, Barcode & thermal printer, Inventory, purchases & ledger, Analytics & daily reports, Daily cloud backup. Business plan line now "Everything in Dukaan". Price unchanged (Rs 2,499/mo). File: `content/landing-content.json`.

## 2026-11-13: Shooting stars start with the section
- Shooting stars now start the moment the final CTA scrolls into view (IntersectionObserver adds `.final.in-view`): the first streaks across the glow right away, a second one at a different angle follows, and both repeat (6.5s / 8s). More visible: longer fading tail + glowing head. Reduced-motion visitors don't get them. Files: `components/Sections.jsx`, `styles.css`.

## 2026-11-13: Jeans icon in counter demo
- Each till's product tile now shows a white jeans icon on the blue gradient (new `jeans` icon in `Icons.jsx`). Product renamed "Denim Jacket · Size M" → "Denim Jeans · Size 32" (`counters.product`) so the label matches the icon. Works in light and dark. Files: `components/Counters.jsx`, `components/Icons.jsx`, `content/landing-content.json`, `styles.css` (`.till-thumb`).

## 2026-11-13: Fewer stars in final CTA
- Owner feedback: too many stars. `StarField` now has 7 hand-placed, well-spaced stars around the glow (each glows and dims at its own pace) plus the occasional shooting star. Removed the 90-star generator and the 4-point sparkles (`.sparkle` CSS). Files: `components/Sections.jsx`, `styles.css`.

## 2026-11-13: Star field around the final CTA glow
- Replaced the 7 static dots with a `StarField` (in `Sections.jsx`): 90 deterministic stars, ~60% clustered in an ellipse around the blue glow, each one glowing (bright with a blue-white halo) and dimming almost out at its own pace; 7 bright 4-point sparkles near the glow; an occasional shooting star (every ~9s). Disabled automatically for reduced-motion visitors. Files: `components/Sections.jsx`, `styles.css` (`.final-stars`, `.star`, `.sparkle`, `.shooting`).

## 2026-11-13: Dark mode
- Sun/moon toggle in the navbar (`ThemeToggle` in `Sections.jsx`). First visit follows the device's light/dark setting; the visitor's choice is remembered (`localStorage` key `zap-theme`). An inline script in `index.html` sets the theme before first paint (no white flash). Switching uses a circular reveal from the button (View Transitions API; instant where unsupported or with reduced motion).
- Dark palette: deep navy base `#070b16` (not pure black), cards one step lighter (`--surface #0f1829`), brand blue lifted (`#2b95ff`), yellow kept as the lightning accent, black-based shadows.
- Section details: dark-glass navbar; hero blue glow (amber when offline); the POS screen and WhatsApp chat use their own dark UIs; day timeline becomes a quiet dawn-to-night gradient; counter demo wires/dots dimmed; receipts, sticky notes and stickers stay paper-colored (slightly dimmed) with a blue offset shadow on stickers; pricing toggle and compare table themed; footer/final CTA stay one step darker than the page.
- Refactor so themes work: new tokens `--surface`, `--solid`, `--on-paper`, `--sticker-shadow`; hard-coded `background: #fff` on cards replaced by `var(--surface)`.
- Files: `styles.css`, `components/Sections.jsx`, `index.html`. New rule 5c in `CLAUDE.md`.

## 2026-11-13: Reviews handwritten note
- Note under the review cards changed from the internal "placeholders, add real reviews…" to customer-facing copy: "real shops, real counters, taking their business to the next level" (`reviewsSection.note`). The review texts themselves are still placeholders until real reviews are added.

## 2026-11-13: Offline bills pile up and fly back as paper planes
- While the internet is off, each offline bill drops onto a small messy stack of paper slips beside the monitor ("BILL #1043 · Rs 2,980").
- The demo goes back online by itself after ~5.6s (visual demo, owner request): the slips fold away and turn into blue paper planes that fly one by one into the cloud card, then "All N bills synced · Nothing lost" → normal. Clicking the switch while syncing does nothing.
- Replaced the earlier round flying-receipt-icon effect. Added `plane` icon. Files: `components/Hero.jsx`, `components/Icons.jsx`, `styles.css`.

## 2026-11-13: Hero underline back + internet-down animation sequence
- Yellow self-drawing underline (`Squiggle`, re-added to `Bits.jsx`) under the last headline row "See every branch.".
- Internet switch now runs a full, logical sequence (`phase` state in `Hero.jsx`):
  - **OFF** → warm amber glow over the hero, brief screen glitch as the connection drops, sync chip turns orange with a pulsing "signal lost" ring and a bumping bill counter, receipt "SAVED OFFLINE".
  - **ON again** → "Back online · Syncing N bills…" with a filling progress bar and receipt icons flying from the receipt into the cloud chip; receipt "SYNCING…".
  - → "All N bills synced · Nothing lost" (green chip, green screen glow), then back to normal.
- JSON: added `hero.syncedNote`. Files: `components/Hero.jsx`, `components/Bits.jsx`, `content/landing-content.json`, `styles.css`.

## 2026-11-13: Internet switch note arrow
- The handwritten arrow next to the Internet switch now points straight left at the button (`.scribble.left.net-note .arrow { rotate(25deg) }`; hover nudge uses matching `pointNet` keyframes). Phones keep their own up-pointing arrow. File: `styles.css`.

## 2026-11-13: Hero right side restored (owner-locked)
- Owner wants the original right side kept: two-column hero restored (`.hero-grid` 1fr / 1.02fr, `.hero-stage` padding, right-side glow). Monitor + Active Bill screen, receipt overlap, "3 branches synced" chip and phone tag are exactly as before.
- Left column now holds the new copy: kicker "Made for shops in Pakistan", headline "Sell at every counter. / Track every item. / See every branch.", POS description, CTAs, Internet switch with note, trust list.
- Removed (no longer used): headline product chips (`.hr-chip`, `.hr-ic`, `chipIn`, `rows[].icon/chip/chipNote`), centered `.hero-head`, `.sr-only` + `srTitle` (the h1 is real text again).
- Offline note shortened ("saved offline, syncs later"); on phones the note's arrow points up at the switch.
- Files: `components/Hero.jsx`, `content/landing-content.json`, `styles.css`. Rule added to `CLAUDE.md`: the hero's right side is locked.

## 2026-11-13: Hero rewritten product-first + logic fix (internet, not power)
- Why: "Power OFF / Billing ON" was illogical. A power cut turns the PC off too. What actually fails during load shedding is the **internet** (router down, PC on UPS), and offline billing is the real feature.
- New headline (centered, 2-column grid): **"Sell at every counter. / Track every item. / See every branch."** ("every …" in brand blue), each with a live product chip (3 counters live, 1,284 in stock, Rs 1.24M today). Chips hidden on mobile.
- Demo switch is now **Internet ON/OFF** above the counter scene. OFF → POS screen, receipt and sync chip show offline billing with a bill counter ("will sync later"). The **night mode was removed** entirely (hero `.night` styles, star glow, `html[data-power]` navbar rules, the `document.documentElement.dataset.power` effect).
- Same logic fix elsewhere: timeline 15:00 card is now "Internet down / Router's off. Billing isn't." (mentions UPS); final CTA "Ready when the internet isn't."; `brand.about`; page `<title>` and meta description now describe the POS.
- Removed: Power/Billing pill headline (`.h-switch`, `.hs-*`, `hold`/`invite`/`bump` keyframes). Added: `wifi` icon, `.h-rows`/`.hr-*`, `.net-toggle`/`.nt-*` styles.
- Files: `components/Hero.jsx`, `components/Icons.jsx`, `components/Day.jsx`, `content/landing-content.json`, `styles.css`, `index.html`.

## 2026-11-13: Hero redesign: switch headline, centered layout (replaced next day)
- Why: the old hero (two-line headline with a colored second line, text left / screen right) looked too close to a competitor's site.
- New headline **"Power [ON] / Billing [ON]"** with real toggle pills built into the words. The Power pill IS the load-shedding switch (`role="switch"`): tap it and it flips to OFF, the hero goes to night, "Power" fades, and the **Billing pill stays ON**, glowing (`hold`) with a yellow "+N" bills badge. Words sit in a 2-column grid so the pills always line up.
- Centered hero (kicker, headline, lead, CTAs, trust) with a wide counter scene below (monitor center, receipt left, sync chip right, 3D tilt kept).
- Removed: yellow squiggle underline (`Squiggle` in Bits.jsx + CSS), separate power-switch row (`.power-switch`, `.ps-*`, `.switch-row`), old `.hero-grid` / `.h-top` / `.h-bottom` styles. Added `.sr-only` utility; the h1 has a hidden full-sentence title for screen readers/SEO.
- JSON `hero` keys changed: removed `titleTop`, `titleBottom`, `switchLabel`; added `powerWord`, `billingWord`, `srTitle`, `switchAria`, `nightNote`; new `description` and `switchNote`.
- Files: `components/Hero.jsx`, `components/Bits.jsx`, `content/landing-content.json`, `styles.css`.

## 2026-11-12: Live network wires in counter demo
- The dotted lines between the Master PC and the counters now flow continuously (`wireFlow`), with small glowing blue "data packets" riding along a second path (`.flow`, `packetFlow`), so the connection feels live.
- The Sell-button pulse (`.pulse`) and the Sold/Synced animations are unchanged and play on top.
- Files: `components/Counters.jsx` (extra `.flow` path), `styles.css` (counter demo block).

## 2026-11-12: FAQ chat live indicator + BOT tag
- Chat header shows it's an automated assistant: "BOT" tag after "ZAP POS Support"; status reads "Live · replies instantly".
- Live animations: the status dot blinks (`liveBlink`) and the avatar's green presence dot sends out a soft ring (`livePing`), both 1.6s loops, disabled automatically for reduced-motion users.
- Files: `components/Faq.jsx`, `styles.css` (FAQ block; merged duplicate `.chat-who b` rule).

## 2026-11-12: FAQ chat header redesign
- WhatsApp-style chat header: back arrow, round avatar (blue bolt on white, green presence dot), "online" with green dot ("typing…" in italic green while answering), video + call icons, gradient bar with soft shadow. Replaced the square logo that was clipped inside a white circle.
- Added icons `chevL`, `video` to `Icons.jsx`; `Faq.jsx` no longer imports `Logo`.
- Files: `components/Faq.jsx`, `components/Icons.jsx`, `styles.css` (FAQ block).

## 2026-11-12: Navbar logo text color
- Bug fix: with load shedding ON and the page scrolled, the nav pill turned white while "ZAP POS" stayed white (invisible). Night-mode nav rules now use `html[data-power="off"] .navbar …` so they beat `.navbar.scrolled .nav-pill`.
- Wordmark now two-tone everywhere: "ZAP" in heading color, "POS" in brand blue (`.brand-accent`, lighter blue at night/footer) via a `BrandName` helper in `Sections.jsx` (navbar + footer).
- Files: `components/Sections.jsx`, `styles.css`.

## 2026-11-12: Hardware note arrow
- The handwritten "no new hardware needed" arrow now points up toward the hardware stickers instead of down into empty space (`.scribble.left.hw-note .arrow` flips it vertically). File: `styles.css`.

## 2026-11-12: Hero underline position
- Moved the yellow squiggle under "The billing doesn't." lower (`bottom: -.36em`, slightly thinner) so it no longer cuts through descenders (the "g"); added more space below the headline (`.hero h1` margin-bottom 40px). File: `styles.css`.

## 2026-11-12: Vercel deployment setup
- Added `src/zappos-web/vercel.json` (build to `dist/`, long cache for hashed assets) so the landing page can be hosted on Vercel with Root Directory `src/zappos-web`.
- `App.jsx`: in production the API fetch only runs when `VITE_API_URL` is set, so the static Vercel site makes no failing `/api` requests and uses the bundled JSON.
- Docs: deployment sections in `CLAUDE.md` and `docs/ARCHITECTURE.md` (§2, §7), roadmap updated.
- Verified: production build loads with 0 API requests and 0 console errors.

## 2026-11-12: Claude project docs
- Added `CLAUDE.md`, `docs/ARCHITECTURE.md`, `docs/CHANGELOG.md`, `.claude/settings.json` and commands `/ship`, `/new-section`, `/update-content`, so future sessions can work without re-reading the whole codebase.
- Rule: Claude docs must be updated with every change.
- `.gitignore`: ignore `.claude/settings.local.json`. `README.md`: links to the docs.

## 2026-11-12: First push to GitHub
- Private repo `Muneeb-akhtar/ZAP-POS`, branch `main`, 28 files (node_modules / wwwroot / archives ignored).
- Pre-push audit removed dead code: 5 unused mockup screens, 28 unused CSS rules, 2 unused CSS variables, 5 unused icons, unused `brand.tagline`, unused API code (CORS, endpoints explorer, unused controller field). Fonts limited to Latin subsets (build output ~1.8 MB → 768 KB).

## 2026-11-12: Landing page v3 (current design)
- Concept "The lights go out. The billing doesn't.": load-shedding switch in the hero (page goes dark, offline bill counter, printing receipt), shop-type ticker, "A day at your counter" timeline, live multi-counter demo, hardware stickers, pricing as thermal receipts + comparison table, sticky-note reviews, WhatsApp-chat FAQ, night CTA, dark footer with wordmark.
- Hover animations site-wide (pointer devices only, reduced motion respected). Final CTA bolt spins on tap/click only (no hover, owner request).
- Fonts bundled via @fontsource (no Google Fonts).

## 2026-11-12: Project setup
- React + Vite landing page and ASP.NET Core 8 API (`GET /api/landing` serves `landing-content.json`), Visual Studio solution, blue brand + lightning-bolt logo.
