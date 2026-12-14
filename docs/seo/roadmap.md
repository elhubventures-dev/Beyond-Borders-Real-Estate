# 30 / 60 / 90 day roadmap

Owner: Beyond Borders. Code cannot finish the items marked “owner”. No paid links and no bulk directory spam.

## Days 1–30

- Owner: add the site to Google Search Console and Bing Webmaster Tools. Submit the sitemap for the host you index. `site.ts` and `.env.example` use `https://www.beyondborders.ng`. Local `.env.local` uses `https://beyondborders.ng`. Pick one, set `NEXT_PUBLIC_SITE_URL` to it, and redirect the other.
- Owner: complete both Google Business Profiles (Jahi and GRA Phase 2) with the same name, address, and phone as the contact page. Send the profile URLs so they can be added to `sameAs`.
- Owner: have a lawyer read `/privacy/` before treating it as the final policy.
- Owner: supply a GA4 measurement ID if analytics should be installed. Do not add the tag until the privacy notice mentions it.
- Code already done: metadata, schema, robots, sitemap `lastmod`, `llms.txt`, manifest, answer blocks, privacy page.
- Check the first 20 indexed URLs for the old doubled title once Google recrawls.

## Days 31–60

- Owner: ask recent buyers for reviews on the Google profiles. Publish a review on the site only when it is a real quote with permission. Do not invent ratings.
- Owner: if Bing IndexNow is wanted, create a key in Bing Webmaster Tools and add the key file. The key is not in this repo.
- Write the Abuja land or smart-home page from [content-briefs.md](content-briefs.md) only if it will not repeat `/lands/` or `/houses/`.
- Refresh one 2018 post with firsthand material, and set `dateModified` to that edit.
- Re-run the prompt list in [ai-citation-baseline.md](ai-citation-baseline.md) and note wrong prices or addresses.

## Days 61–90

- Owner: quarterly check that Christmas promo prices are still the prices on the estate pages. Remove or rewrite promo copy when the offer ends. Do not leave a dead discount in the sitemap as if it were new.
- Add opening hours and map coordinates to the contact page and to schema only when the company confirms them.
- Technical pass: titles, canonicals, sitemap, robots, and a sample of `Offer` prices against the page.
- Owner: partnerships and mentions that are real (suppliers, associations, press). Do not buy links.

## Measures to watch

Indexed page count, impressions and clicks for Abuja homes, Abuja land, and Port Harcourt land, average position for those themes, inspection and enquiry submissions from organic visits, AI referral sessions once GA4 exists, and how often the brand is cited in the prompt list.

Lighthouse was not run against production in this pass. Run it on the homepage and one estate page, mobile and desktop, after deploy, and keep the numbers with this file.
