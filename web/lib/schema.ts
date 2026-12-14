import { leadershipAnnouncement } from "@/content/pages";
import type { Project, Unit } from "@/content/projects";
import { site } from "@/content/site";
import type { BlogPost } from "@/content/blog";
import { absoluteUrl } from "@/lib/utils";

/** Same host as canonicals (`NEXT_PUBLIC_SITE_URL`, otherwise site.url). */
function siteOrigin() {
  return absoluteUrl("/").replace(/\/$/, "");
}

export const organizationId = `${siteOrigin()}/#organization`;

const abujaStreet = `${site.address.line1}, ${site.address.line2}`;
const phStreet = `${site.addressPh.line1}, ${site.addressPh.line2}`;

function postalAddress(streetAddress: string, locality: string, region?: string) {
  return {
    "@type": "PostalAddress",
    streetAddress,
    addressLocality: locality,
    ...(region ? { addressRegion: region } : {}),
    addressCountry: "NG",
  };
}

/** Parse a single visible naira amount. Skips ranges, "from", and non-prices. */
export function ngnAmount(price: string): number | null {
  const text = price.trim();
  if (!text || /contact|sold|ongoing|request|ask|confirm/i.test(text)) return null;
  if ((text.match(/₦/g) ?? []).length !== 1) return null;
  if (/\bfrom\b|[–—]|\bto\b/i.test(text)) return null;
  const match = text.match(/₦\s*([\d,.]+)\s*(billion|bn|million|m)?/i);
  if (!match) return null;
  const value = Number(match[1].replace(/,/g, ""));
  if (!Number.isFinite(value)) return null;
  const unit = (match[2] ?? "").toLowerCase();
  if (unit === "billion" || unit === "bn") return Math.round(value * 1_000_000_000);
  if (unit === "million" || unit === "m") return Math.round(value * 1_000_000);
  if (value < 1000) return null;
  return Math.round(value);
}

export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "RealEstateAgent",
        "@id": organizationId,
        name: site.legalName,
        alternateName: site.name,
        url: siteOrigin(),
        logo: absoluteUrl(site.logo),
        image: absoluteUrl(site.ogImage),
        email: site.email,
        telephone: site.phone,
        description: site.description,
        address: postalAddress(abujaStreet, "Abuja"),
        areaServed: [
          { "@type": "City", name: "Abuja" },
          { "@type": "City", name: "Port Harcourt" },
        ],
        department: [
          {
            "@type": "RealEstateAgent",
            name: `${site.name} Abuja`,
            telephone: [site.phone, site.phoneAlt, site.phoneExtra],
            email: site.email,
            address: postalAddress(abujaStreet, "Abuja"),
          },
          {
            "@type": "RealEstateAgent",
            name: `${site.name} Port Harcourt`,
            telephone: [site.phonePh, site.phonePhAlt],
            address: postalAddress(phStreet, "Port Harcourt", "Rivers"),
          },
        ],
        sameAs: [site.social.facebook, site.social.instagram, site.social.instagramPh],
      },
      {
        "@type": "WebSite",
        "@id": `${siteOrigin()}/#website`,
        url: siteOrigin(),
        name: site.name,
        description: site.description,
        inLanguage: "en-NG",
        publisher: { "@id": organizationId },
      },
    ],
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function listingJsonLd(project: Project, units: Unit[], path: string) {
  const products = units.flatMap((unit) => {
    const price = ngnAmount(unit.price);
    if (price == null) return [];
    const description = unit.highlights?.length
      ? unit.highlights.join(", ")
      : `${unit.title} at ${project.name}, ${project.locationBadge}.`;
    return [
      {
        "@type": "Product",
        name: `${project.name} — ${unit.title}`,
        description,
        image: absoluteUrl(unit.image ?? project.cardImage),
        brand: { "@type": "Brand", name: site.legalName },
        offers: {
          "@type": "Offer",
          priceCurrency: "NGN",
          price,
          availability: project.soldOut
            ? "https://schema.org/SoldOut"
            : "https://schema.org/InStock",
          url: absoluteUrl(path),
          seller: { "@id": organizationId },
        },
      },
    ];
  });

  if (products.length === 0) return null;

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${project.name} published prices`,
    url: absoluteUrl(path),
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: product,
    })),
  };
}

export function blogPostingJsonLd(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    image: post.image ? absoluteUrl(post.image) : undefined,
    mainEntityOfPage: absoluteUrl(`/${post.slug}/`),
    author: { "@id": organizationId },
    publisher: { "@id": organizationId },
  };
}

export function aboutPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${absoluteUrl("/our-company/")}#webpage`,
        url: absoluteUrl("/our-company/"),
        name: "About Beyond Borders Real Estate",
        about: { "@id": organizationId },
        mainEntity: { "@id": organizationId },
        publisher: { "@id": organizationId },
      },
      {
        "@type": "Person",
        "@id": `${siteOrigin()}/#patrick-sile`,
        name: "Patrick Sile",
        honorificPrefix: "Mr.",
        jobTitle: leadershipAnnouncement.role,
        worksFor: { "@id": organizationId },
        description:
          "Managing Director of Beyond Borders Real Estate Ltd from 1 September 2026, with over 13 years of experience in business management, banking, and corporate governance.",
        image: absoluteUrl(leadershipAnnouncement.image),
      },
    ],
  };
}

export function contactPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    url: absoluteUrl("/contact-us/"),
    name: "Contact Beyond Borders",
    mainEntity: { "@id": organizationId },
  };
}

export function serviceJsonLd(service: { title: string; summary: string; slug: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    url: absoluteUrl(`/our-projects/${service.slug}/`),
    provider: { "@id": organizationId },
    areaServed: { "@type": "City", name: "Abuja" },
  };
}
