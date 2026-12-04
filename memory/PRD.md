# PRD - ABC Rummy Games (abcrummygames.com)

## Original problem statement
"Muje Aysa Website Bana Do Acha Sa Okk Mera Domain Se Okk Img Or Baki Chez De Raha hu Same Ui Chaiye Okk Na" (reference screenshot: All Yono App list UI)
Follow-ups: "Ispe Se Seo Ka taitel or Destion Nikalke Mera Pe Add karni Hay okk Seo Pe coush Karo okk Hard coding rahega okk" (reference allyonoapp.com HTML) and
"2No Page Download Pe open hoga Aysa Dekna chaiye Okk Pama Link De raha Hu Sab Ka okk" (detail page screenshot + reference HTML + their Yoast sitemap of /game/<slug>/ URLs).

## Architecture
- FastAPI + MongoDB: `apps` collection (name, slug, icon_url, bonus, min_withdraw, download_url, rating, size, description, is_new, order), JWT cookie admin auth (seeded from env).
- React (CRA) + framer-motion + lenis. Routes: /, /game/:slug/, /about-us, /contact-us, /disclaimer, /privacy-policy, /terms-and-conditions, /admin.
- SEO: hardcoded title/description/keywords/OG/Twitter/JSON-LD in index.html; per-page SEO via Seo component; per-app SoftwareApplication + HowTo + FAQPage JSON-LD; robots.txt; sitemap.xml (99 URLs).

## User personas
- Visitors (Indian mobile users) looking for rummy/yono apps and bonuses.
- Site owner (admin) managing app listings.

## Core requirements
- Same UI as the reference: header, nav strip, banner, All/New tabs, numbered app list, Download button -> detail page.
- Detail page: logo, name, stats, big download, Telegram promo, related apps, info table, steps, FAQ, notice.
- Admin add/edit/delete apps.

## Implemented (2026-11-29)
- Customer banner (public asset URL) replaces the generated banner on home + category pages and the social share image.
- 84 customer logos imported from zip → /frontend/public/logos/*.webp (256px). backend/logo_map.json applied on startup (idempotent): 74 sitemap apps matched, 21 unmatched names created as New Apps (shown on top). Sitemap now 128 URLs.
- Apps still without logo: 123 Rummy, Diwa Game, Diwa Slots, Diwa VIP, Diwa Win, Hi Rummy, Hindi 777, Jaiho 91 Games, Jaiho Arcade, Jaiho777 VIP, Jeet Rummy, Maha Yono Games, Rush Gala, Slots Winner, Spin 101, Spin Dost, VIP Rummy, Yono Slots.
- 8 category pages at the customer's exact URLs (/game/category/...), each with its own title, description, CollectionPage, ItemList, Breadcrumb and FAQ structured data. Admin can tag apps to categories; untagged categories fill automatically (all apps / new apps / names with "Rummy"). Sitemap now has 107 URLs.
- Full site + detail pages + admin panel + SEO setup.
- 93 apps seeded from the customer's sitemap (slugs + logo URLs from abcrummygames.com/wp-content).

## Known issues / placeholders
- The logo images on abcrummygames.com are blocked by Cloudflare (403), so letter icons show as a fallback. Logos need to be uploaded or re-hosted.
- Placeholders: bonus ₹51, rating 4.5, size 50 MB, empty APK links (the button goes to Telegram), Telegram https://t.me/abcrummygames, email contact@abcrummygames.com.

## Backlog
- P0: Real logos (logo upload in admin) and real APK links/bonus per app.
- P1: Server-side prerender for SEO crawlers; bulk import/edit.
- P2: WhatsApp floating button, download click counter.

## 2026-11-29 – Detail page logo fix
- AppIcon: letter fallback now shown only when logo missing/broken (not while loading); old remote wp-content URLs show letter instantly; logo bg white instead of grey; eager + high priority decode.
- 16 apps still have no local logo (Yono Slots, 123 Rummy, VIP Rummy, Rush Gala, Jaiho 91 Games, Hindi 777, Jaiho777 VIP, Slots Winner, Diwa Game, Spin 101, Jaiho Arcade, Hi Rummy, Diwa Slots, Diwa VIP, Diwa Win, Maha Yono Games).
- Live site needs Re-deploy to get latest logo/data updates.
- 2026-11-29: Speed: banner /banner-3.webp (1439w) + /banner-3-m.webp (800w) via srcset + preload in index.html; app logos re-encoded to 192px (1059KB -> 676KB); /api/apps preloaded in index.html.
- 2026-11-29: VIP Rummy logo added (batch6). All 117 apps have local logos.
- 2026-11-29: Site logo replaced with user's AbcRummyGames.com logo: header Logo.jsx (/abc-rummy-games-logo.webp, same 36/40px size), favicon.ico/48/192/apple-touch, og/twitter image + Organization JSON-LD logo (/abc-rummy-games-logo-512.png). Banner now /banner.webp (black bg removed). from web archive copies of the original site, saved as /logos/<slug>.webp, applied via startup migration batch4. Still missing: 123 Rummy, VIP Rummy, Rush Gala. Yono Slots archive logo looks same as Yono Games logo.


## USER RULE (must follow) – page content
- User sends content page-by-page ("option same rahega, sirf mera content update"). Keep page layout/options (hero, buttons, stat boxes, related apps, details table, red FAQ box, notice) SAME; replace only that page's text (About + info sections) with the user's content, exact words, in the site's own style (red headings w/ blue left border, blue accordion boxes). Never touch other pages.
- Per-page content lives in /app/frontend/src/content/pageContent.js (PAGE_CONTENT[slug] = HTML, no own <style>, wrapper class "yr"; content's h1 converted to h2 since hero has the h1). AppInfo.jsx renders details table + this content instead of default text. Styles for .yr in index.css.
- Page FAQs from user content go into FAQ_OVERRIDES in appContent.js (shown in the red FAQ box + FAQ JSON-LD); remove FAQ from content HTML so only 1 FAQ exists.
- Per-page SEO overrides: SEO_OVERRIDES in /app/frontend/src/lib/appContent.js (done: yono-games, yono-rummy-apk, yono-slots-app).
- 2026-11-29: Added "Yono Gamers APK" guide content to /game/yono-games/.
- 2026-11-29: Content + FAQ done: yono-games, spin-rummy, 567-slots, yono-rummy-apk, teen-patti-master-apk, rush-gala, spin-dost, golds-rummy, win-rummy-apk, ok-rummy-app, 123-rummy. Shared .ic icons via ICON_GRID/ICON_SHIELD/ICON_MEDAL in pageContent.js; .sysreq grid, .yrt table, .rating-box, .tag styles in index.css.
- 2026-11-29 (batch 2): Content + FAQ done: jaiho-play, jeet-spin (₹34 article), jeet-rummy (Jeet Spin earnings article, per user), spin-101 + spin-101-2, ind-rummy, yono-vip, bingo-101, rummy-91, golds-rummy-list (user's "Gold Rummy" article — no exact "Gold Rummy" slug; confirm with user), maha-yono-games, hi-rummy, jaiho-91-games-2-2, gogo-rummy + gogo-rummy-apk, rummy-77-apk, jaiho-slots + jaiho-slots-apk, max-rummy-apk, dhan-game, slots-spin + slots-spin-2-2 + slots-spin-apk-2. External download buttons in user content (jeetspin18.com, goldrummy7.com, rummyzipl.com) were NOT added (page already has download button). Jeet Spin APK size kept as user's placeholder "[APK SIZE] MB".
- PENDING (user sent, not yet added — ask user to resend): Rumble Rummy, INR Rummy, Club INR, Rummy Ludo, Boss Rummy, Money Rummy, VIP Rummy. User will send more tomorrow.
- 2026-11-30: DONE content+FAQ: money-rummy, inr-rummy, rumble-rummy + rumble-rummy-apk, club-inr, rummy-ludo (Hindi), boss-rummy, vip-rummy (Hinglish). Verified at 390px (.yr + 3 accordions render). User's own download buttons (moneyrummykk, earntp/rummyludoapp30, bossrummyuu/goldrummy10, viprummy6) NOT added — page already has download button; user comments said "CHANGE DOWNLOAD LINK HERE" → ask if they want the page's existing download button link changed to these URLs.
- 2026-11-30 (batch 4): DONE content+FAQ: ind-slots (Hindi, ₹2000, 57 MB), bet-213 (English, ₹91, 46 MB), my-777 (Hindi, ₹777, 56 MB), yono-arcade (Hindi, ₹57, 32 MB), spin-winner (Hindi, ₹51 + Free Spins, 36 MB). Verified at 390px: 1 .yr, 3 accordions, sysreq, single FAQ section each. Slugs found in backend/seed_data.py.
- OPEN QUESTION to user: change existing download button links to user's URLs (money/ludo/boss/vip)?
- 2026-11-30: DONE maha-games + maha-games-2 (duplicate page, same content; FAQ via FAQ_OVERRIDES["maha-games-2"] alias; user's extra intro line added as first paragraph), yono-slots-app (Hindi, 44 MB; SEO override kept). Both moved to New Apps automatically.
- 2026-11-30 (batch 5, agent-written per user "SEO type, unique keywords"): original Hinglish/English guides + unique FAQ + unique SEO title/desc/tags for teen-patti-gold, yono-rummy-store, yono-rummy-games, game-3f, goa-spin, golds-bet, more-yono-game, new-yono-app, rani-slots (content/pageContentA.js) and rummy-ares, rummy-noble, rummy-zip, yn-rummy, yoyo-slots, yoho-slots, yono-808-slots, yono-all-games, rummy-365 (pageContentB.js). Each has a distinct angle (card ranking, formats, glossary, tournaments, KYC, RTP, jackpots, bankroll etc.). Bonus amounts = site's listed values framed as unverified; no sysreq (sizes unknown). Shared icons + acc() helper in content/icons.js. Merged via spreads in PAGE_CONTENT / SEO_OVERRIDES / FAQ_OVERRIDES.
- 2026-11-30: User content added: jaiho-91 (user's English intro line first, Hinglish article, 5 FAQ) and abc-rummy-apk (English article + sysreq + Legal Disclaimer 18+ note, 11 FAQ) in content/pageContentC.js.
- 2026-11-30: User content added: mbm-bet (Hindi, 51 MB), spin-777 (English + user's intro line, no sysreq), 567-slots REPLACED with user's new ₹67 article + user intro line (₹567 in intro vs ₹67 in article — user's text kept; mapping "567-slots": CONTENT_D["567-slots"]; old SLOTS_567 const left unused in pageContent.js) — all in pageContentD.js. 101-z-2 (English, 26 MB) and jaiho777-vip (English + user's Hindi intro line) in pageContentE.js. FAQs in FAQ_D / FAQ_E.
- 2026-11-30: Home tabs changed per user: "New Apps" tab = apps whose content is done (slug in PAGE_CONTENT), "All Apps" tab = pending apps only (no content yet). Logic in AppList.jsx (hasContent). Adding a slug to PAGE_CONTENT auto-moves app to New Apps. Category pages unchanged (still use is_new). At time of change: 47 done, 70 pending.
- 2026-11-30: jeet-spin SEO per user: HERO_OVERRIDES in appContent.js (intro = user's short description; top headline reverted to old auto title per user, SEO title only in meta), SEO_OVERRIDES title/desc/keywords (focus "jeet spin"), DB one-time migration "jeet_spin_v1" in server.py sets download_url (jeetspin18.com link), bonus ₹34, description, is_new.
- 2026-11-30: SEO from user's Yoast settings: home meta/og/twitter desc + WebSite JSON-LD desc = Yoast home description; Organization @id + alternateName "Abc Rummy Games"; app pages: removed fake aggregateRating (ratingCount 1000), absolute logo URL, added BreadcrumbList (Home » App, Yoast breadcrumbs), og:type article; /admin gets noindex; added public/sitemap_index.xml (old Yoast sitemap URL) + listed in robots.txt. Page layouts unchanged.
- 2026-11-30: content/pageContentF.js: yono-games REPLACED with user's ₹791 Hindi article (49 MB; mapping "yono-games": CONTENT_F["yono-games"]; old YONO_GAMES const in pageContent.js left unused), inr-slots (English, APK Size row omitted because user's text had "[APK SIZE]" placeholder), game-rummy (36 MB), hindi-777 (33 MB), 777-game (38 MB). Shared GENERIC_ACCORDIONS(name, bonus, finalTitle) + GENERIC_FAQ + sysreq(size) helpers reproduce the user's standard Hindi template. FAQs in FAQ_F (merged last via Object.assign).
- 2026-11-30: 567-slots: user's short line ("567 Slots एक mobile-friendly gaming platform…₹567") moved from top of article into the hero short-description box via HERO_OVERRIDES intro (interpreted "2 No" = the 2nd box under the title). Hero headline/bonus box still show ₹251 from DB.
- 2026-11-30: AppInfo.jsx: added "Description" heading (h2.box-title, 24px, same red/blue-border style) between App Details table and article, on every app page that has an article.
- 2026-11-30: pageContentG/H/I: yn-777-apk, jaiho-arcade, saga-slots, rummy-888, jaiho-777-apk, yes-spin, good-slots-app, slots-winner, 789-jackpots, top-rummy, diwa-game-2 ("Diwa Game").
- 2026-11-30: pageContentJ.js: neta-vip (₹499, 52 MB), ind-club (₹91, 32 MB), share-slots (₹100–₹500, no sysreq), diwa-win (₹51, 32 MB), diwa-vip-2 (₹91, no sysreq), diwa-slots (Hindi ₹51), joy-rummy-2 (₹550 Hindi; user's Q&A FAQs moved to native box; hero bonus still DB ₹99), diwa-777 (₹200). FAQs in FAQ_J. Backend migration "content_new_v1" sets is_new=True for all user-content apps (CONTENT_NEW_V1 in server.py) so category "New" pages match. Verified at 390px: single FAQ section each.
- 2026-11-30: pageContentJ.js: yono-777 (₹78 Cash Bonus, 43 MB), spin-crush (Real Money Spin & Win, custom bonus block, 38 MB), love-rummy (₹550, 39 MB), ever-777 (English ₹550, no sysreq). CONTENT_NEW_V2 in server.py sets is_new=True on every startup (no meta flag) — append new slugs there.
- 2026-11-30: share-slots-2 (2nd "Share Slots" page) now uses the same Share Slots article + FAQ (alias in pageContentJ.js), is_new via CONTENT_NEW_V2.
- 2026-11-30: jaiho-91 meta description set (user's text) via META_DESC map in appContent.js (desc only; title/keywords stay auto). Add future description-only requests to META_DESC.
- 2026-11-30: spin-gold (₹37, 27 MB) in pageContentJ.js; new pageContentK.js: jaiho-win (₹200, 34 MB), spin-lucky (₹42, 33 MB, custom wallet block, no withdrawal h3), mkm-bet (betting wording, "Latest Version 2026" block, 48 MB). FAQ_K merged in appContent.js. All in CONTENT_NEW_V2.
- 2026-11-30: Home tabs changed per user: New Apps = exactly NEW_APPS list in AppList.jsx (golds-rummy, 123-rummy, spin-dost, jaiho-play, spin-rummy, jeet-rummy, jeet-spin, vip-rummy, rush-gala, in that order); All Apps = every app (117). Content-based split removed.
- 2026-11-30: New page /new-apps/ (pages/NewApps.jsx): own SEO title/desc/keywords/canonical, JSON-LD (CollectionPage+ItemList, FAQPage, BreadcrumbList), purple hero + 4 info cards, the 9 NEW_APPS (lib/newApps.js), SEO text, 5 FAQs. Home "New Apps" tab is now a link to /new-apps/; "All Apps" links to "/". AppList.jsx exports AppTabs/AppRows/useApps/pickNewApps. Added to sitemap.xml.














## 2026-11-30 updates
- New Apps page text + FAQ Q1 open by default on all FAQs (Faq defaultOpen=0)
- Home: Featured Gaming Apps section, slim App search above tabs
- Category pages: SEO content + native FAQs (lib/categoryContent.js)
- Download links: DOWNLOAD_LINKS_V1 by name + goldrummy10 fallback for empty (server.py startup, one-time meta flags)
- Sitemaps: static split sitemaps (page/category/game with image tags) + sitemap.xml + sitemap_index.xml, regenerate with `cd /app/backend && python3 ../scripts/generate_sitemaps.py` after adding apps; robots.txt updated

