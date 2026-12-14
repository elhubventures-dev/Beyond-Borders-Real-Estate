import { site } from "./site";
import { projects, type Project } from "./projects";
import { blogPosts } from "./blog";
import { services } from "./pages";

export type SeoEntry = {
  title: string;
  description: string;
  path: string;
  image?: string;
};

/** Revision for sitemap lastmod on pages that are not dated blog posts. */
export const contentRevision = "2026-12-14";

function withBrand(topic: string) {
  return `${topic} | ${site.name}`;
}

function fitDescription(text: string, pad = true) {
  let clean = text.replace(/\s+/g, " ").trim();
  if (pad && clean.length < 140) {
    const extra = " Confirm current terms when you schedule an inspection.";
    if ((clean + extra).length <= 160) clean += extra;
  }
  if (clean.length <= 160) return clean;
  const slice = clean.slice(0, 157);
  const space = slice.lastIndexOf(" ");
  return `${(space > 110 ? slice.slice(0, space) : slice).trim()}...`;
}

function placeLine(project: Project) {
  const city = project.region === "port-harcourt" ? "Port Harcourt" : "Abuja";
  const loc = project.locationBadge.toLowerCase();
  const hasCity = loc.includes(city.toLowerCase()) || loc.includes("abuja") || loc.includes("port harcourt");
  const where = hasCity ? project.locationBadge : `${project.locationBadge}, ${city}`;
  return project.distanceBadge ? `${where} (${project.distanceBadge})` : where;
}

function priceSentence(label: string | undefined, noun: "Homes" | "Plots") {
  if (!label || /sold out/i.test(label)) return "This offering is sold out.";
  if (/contact|ongoing|request/i.test(label)) return "Ask us for current availability.";
  return `${noun} from ${label}.`;
}

function houseTopic(project: Project) {
  if (project.id === "beyond-towers") return "Beyond Towers in Jabi";
  if (project.id === "manhattan") return "Kings City Manhattan, Igurita";
  if (project.id === "cec-ph") return "Convention Grounds, Port Harcourt";
  if (project.id === "hectare-abuja") return "Hectare Land for Sale in Abuja";
  if (project.houses.length === 0) return `${project.name} Plots`;
  return `${project.name} Homes`;
}

function houseDescription(project: Project) {
  if (project.id === "beyond-towers") {
    return fitDescription(
      "Beyond Towers is The Borderless, twin towers in Jabi, Abuja, with residential apartments, a skybridge, and retail space. Ask Beyond Borders for availability.",
    );
  }
  return fitDescription(
    `${project.name} in ${placeLine(project)}: ${project.houseTypes}. ${priceSentence(project.startingHouse, project.houses.length === 0 ? "Plots" : "Homes")} Book an inspection with Beyond Borders.`,
  );
}

function landDescription(project: Project) {
  const sizes = project.landSizes ? `${project.landSizes}. ` : "";
  return fitDescription(
    `${project.name} land in ${placeLine(project)}. ${sizes}${priceSentence(project.startingLand ?? project.startingHouse, "Plots")} Beyond Borders publishes the price on this page.`,
  );
}

export const defaultSeo: SeoEntry = {
  title: withBrand("Smart Homes in Abuja & Port Harcourt"),
  description: fitDescription(
    "Beyond Borders sells smart homes, Buy & Build plots, and titled land in Abuja and Port Harcourt. See estate prices or book an inspection at the Jahi or GRA Phase 2 office.",
  ),
  path: "/",
  image: site.ogImage,
};

export const seoByPath: Record<string, SeoEntry> = {
  "/": defaultSeo,
  "/our-company/": {
    title: withBrand("About Beyond Borders Real Estate"),
    description: fitDescription(
      "Beyond Borders Real Estate Ltd develops smart homes, Buy & Build packages, and titled land in Abuja and Port Harcourt. Mr. Patrick Sile is Managing Director from 1 September 2026.",
    ),
    path: "/our-company/",
  },
  "/estates/": {
    title: withBrand("Estates in Abuja and Port Harcourt"),
    description: fitDescription(
      "Beyond Borders estates include White City, Royal City, and Beyond Towers in Jabi, Abuja, plus land in Igurita, Isiokpo, and Omagwa, Port Harcourt.",
    ),
    path: "/estates/",
  },
  "/houses/": {
    title: withBrand("Smart Homes for Sale in Abuja"),
    description: fitDescription(
      "White City and Royal City houses for sale in Abuja, plus Aspen, KingsCity Davos, and Beyond Towers in Jabi. Prices are on each estate page.",
    ),
    path: "/houses/",
  },
  "/lands/": {
    title: withBrand("Titled Land in Abuja and Port Harcourt"),
    description: fitDescription(
      "Buy & Build plots, typically 250–750 SQM, plus hectare land banking in Abuja and investment plots in Port Harcourt. Selected estates have a Christmas promo. Terms apply.",
    ),
    path: "/lands/",
  },
  "/schedule-an-inspection/": {
    title: withBrand("Book a Site Inspection in Abuja"),
    description: fitDescription(
      "Book a site inspection at a Beyond Borders project in Abuja or Port Harcourt. Choose the estate, a date, and a time, or call the Jahi and Port Harcourt offices.",
    ),
    path: "/schedule-an-inspection/",
  },
  "/contact-us/": {
    title: withBrand("Contact Abuja and PH Offices"),
    description: fitDescription(
      "Abuja office: Plot 84, Victor B.K Crescent, Jahi. Port Harcourt: First Floor, Vine Yard Plaza, 88 Woji Road, GRA Phase 2. Call +234 907 171 1222 or email info@beyondborders.ng.",
    ),
    path: "/contact-us/",
  },
  "/enquiry/": {
    title: withBrand("Property Enquiry: Homes and Land"),
    description: fitDescription(
      "Tell Beyond Borders what you want to buy, your budget, and your purpose. A consultant follows up with property options in Abuja or Port Harcourt.",
    ),
    path: "/enquiry/",
  },
  "/faqs/": {
    title: withBrand("Buyer FAQs for Homes and Land"),
    description: fitDescription(
      "Answers on where Beyond Borders builds, buying a house or plot, fees, payment plans, and how to book an inspection in Jahi, Abuja or GRA Phase 2, Port Harcourt.",
    ),
    path: "/faqs/",
  },
  "/blog/": {
    title: withBrand("Construction Notes and Offers"),
    description: fitDescription(
      "Construction notes and current offers from Beyond Borders, including published Christmas prices at White City Beverly. Live estate prices stay on the project pages.",
    ),
    path: "/blog/",
  },
  "/our-projects/": {
    title: withBrand("Design and Construction Services"),
    description: fitDescription(
      "Architectural design, general construction, interior design, flooring and roofing, and painting from Beyond Borders, alongside smart homes and land in Abuja and Port Harcourt.",
    ),
    path: "/our-projects/",
  },
  "/privacy/": {
    title: withBrand("Privacy Notice for This Website"),
    description: fitDescription(
      "How Beyond Borders Real Estate Ltd handles names, emails, and phone numbers submitted through the enquiry, inspection, contact, and brochure forms on this website.",
    ),
    path: "/privacy/",
  },
};

for (const project of projects) {
  const samePath = project.landsSlug === project.housesSlug;
  if (!samePath) {
    seoByPath[project.housesSlug] = {
      title: withBrand(houseTopic(project)),
      description: houseDescription(project),
      path: project.housesSlug,
      image: project.cardImage,
    };
  }
  if (project.landsSlug) {
    seoByPath[project.landsSlug] = {
      title: withBrand(samePath ? houseTopic(project) : `${project.name} Land`),
      description: samePath && project.houses.length === 0 ? houseDescription(project) : landDescription(project),
      path: project.landsSlug,
      image: project.cardImage,
    };
  }
}

const serviceTopics: Record<string, string> = {
  "architectural-design": "Architectural Design for Abuja Homes",
  "general-construction": "General Construction for Abuja Homes",
  "interior-design": "Interior Design for Abuja Homes",
  "flooring-roofing": "Flooring and Roofing for Abuja Homes",
  "int-ext-painting": "Interior and Exterior Painting, Abuja",
};

for (const service of services) {
  const path = `/our-projects/${service.slug}/`;
  seoByPath[path] = {
    title: withBrand(serviceTopics[service.slug] ?? service.title),
    description: fitDescription(service.summary, false),
    path,
  };
}

for (const post of blogPosts) {
  const path = `/${post.slug}/`;
  seoByPath[path] = {
    title: withBrand(post.title),
    description: fitDescription(post.excerpt, false),
    path,
    image: post.image,
  };
}

export function getSeo(path: string): SeoEntry {
  const normalized = path.endsWith("/") ? path : `${path}/`;
  return seoByPath[normalized] ?? seoByPath[path] ?? defaultSeo;
}

export const sitemapPaths = Object.keys(seoByPath);
