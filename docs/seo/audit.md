# SEO + GEO audit — Beyond Borders

Audit date: 14 December 2026. Site: https://www.beyondborders.ng (www). Stack: Next.js 15 App Router, content in code, trailing slashes. Markets: Abuja and Port Harcourt, English.

Scores below are the state **before** this pass. Nothing here is a ranking or citation promise. Field Core Web Vitals, Search Console, and live AI answers were not measured.

## Scores before this pass

- Crawling and indexing: 7/10. `robots.txt` and a real sitemap existed. Sitemap `lastmod` was the time of the request, so every URL looked newly edited.
- Rendering: 8/10. Marketing pages are server-rendered. The homepage hero is a client component, and Next still sends its text in the first HTML.
- On-page metadata: 4/10. Titles already included “Beyond Borders”, and the root title template added it again. Inner pages inherited the homepage Open Graph title, description, and URL.
- Structured data: 3/10. One `RealEstateAgent` block, Abuja address only. Visible FAQs, prices, blog posts, breadcrumbs, and the Port Harcourt office were not marked up.
- Content and answer-readiness: 5/10. Estate facts, prices, and FAQs are real. Key pages led with slogans. Project meta descriptions were one shared template. 2017–2018 posts are short rewrites of old theme filler; their URLs were kept.
- Trust pages: 4/10. Contact details are real. There was no privacy page, web manifest, or `llms.txt`. No opening hours, map coordinates, founding year, or Google Business Profile URL are in the repo, so they were not invented.
- Analytics: not installed. The content-security policy allows Google Analytics, but no tag is present.

## What this pass changed

- One `pageMetadata()` helper. Titles are absolute, so the brand is not repeated. Each indexable route sets its own canonical, Open Graph, and Twitter card.
- Titles for key pages put the topic first. Project descriptions use that estate’s location, home or plot type, and published starting price.
- JSON-LD graph: `RealEstateAgent` with both offices, `WebSite` (no sitelinks search box), breadcrumbs where a breadcrumb is visible, `FAQPage` where FAQs are visible, `BlogPosting`, `Service` on the five service pages, `AboutPage` and a `Person` for Mr. Patrick Sile using the published biography, and `Product`/`Offer` only when a unit shows one naira amount.
- `robots.txt` allows search and training crawlers and repeats the `/email-preview/` disallow on every named agent, because a named group does not inherit `*`.
- Sitemap `lastmod` uses each post’s date, or 14 December 2026 for other pages.
- `/llms.txt`, a web manifest, and `/privacy/` (a description of the live forms, flagged for legal review).
- Direct answers under the H1 on the homepage, company, estates, houses, lands, FAQs, contact, blog, and services pages.

## Still open

See [roadmap.md](roadmap.md). New topic URLs were not published. Briefs are in [content-briefs.md](content-briefs.md). The prompt list for manual AI checks is in [ai-citation-baseline.md](ai-citation-baseline.md).

## Assumptions

- www is the preferred host in `site.ts` and `.env.example`. Canonicals and JSON-LD use `NEXT_PUBLIC_SITE_URL` when it is set. The local `.env.local` value is `https://beyondborders.ng` (no www). Production should use one host only, and that host should match Search Console.
- Prices in schema are the numbers printed on the unit, in naira, with no invented end date.
- “From ₦79 million” and “Price on request” are not single offers, so they are left out of `Offer`.
- Training crawlers stay allowed, by the owner’s choice on 14 December 2026.
