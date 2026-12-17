import crypto from "crypto";
import fs from "fs";
import path from "path";

const root = path.resolve("seo");
const content = path.resolve("content");
const force = process.argv.includes("--force");
const today = "2026-12-16";

const facts = JSON.parse(fs.readFileSync(path.join(root, "facts.json"), "utf8"));
const keywords = JSON.parse(fs.readFileSync(path.join(root, "keywords.json"), "utf8"));
const overrides = JSON.parse(fs.readFileSync(path.join(root, "quick-answer-overrides.json"), "utf8"));
const projectsSrc = fs.readFileSync(path.join(content, "projects.ts"), "utf8");
const blogSrc = fs.readFileSync(path.join(content, "blog.ts"), "utf8");
const pagesSrc = fs.readFileSync(path.join(content, "pages.ts"), "utf8");

const hash = crypto
  .createHash("sha256")
  .update(JSON.stringify({ facts, keywords, overrides }))
  .update(projectsSrc)
  .update(blogSrc)
  .update(pagesSrc)
  .update(fs.readFileSync(new URL(import.meta.url), "utf8"))
  .digest("hex");

const outPath = path.join(root, "quick-answers.json");
if (!force && fs.existsSync(outPath)) {
  const current = JSON.parse(fs.readFileSync(outPath, "utf8"));
  if (current.sourceHash === hash) {
    console.log("quick answers unchanged");
    process.exit(0);
  }
}

function words(text) {
  return text.trim().split(/\s+/).filter(Boolean);
}

function countWords(text) {
  return words(text).length;
}

function grab(chunk, name) {
  const match = chunk.match(new RegExp(`\\n    ${name}:\\s*"((?:\\\\.|[^"])*)"`));
  return match ? match[1].replace(/\\"/g, '"') : "";
}

function parseProjects(src) {
  return src
    .split(/\n    id: "/)
    .slice(1)
    .map((part) => ({
      id: part.slice(0, part.indexOf('"')),
      name: grab(part, "name"),
      housesSlug: grab(part, "housesSlug"),
      landsSlug: grab(part, "landsSlug"),
      locationBadge: grab(part, "locationBadge"),
      houseTypes: grab(part, "houseTypes"),
      landSizes: grab(part, "landSizes"),
      region: grab(part, "region"),
      summary: grab(part, "summary"),
      soldOut: /soldOut:\s*true/.test(part),
    }));
}

function parsePosts(src) {
  return src
    .split(/\n  \{\n/)
    .slice(1)
    .map((chunk) => ({
      slug: chunk.match(/slug:\s*"([^"]+)"/)?.[1] ?? "",
      title: chunk.match(/title:\s*"([^"]+)"/)?.[1] ?? "",
      excerpt: chunk.match(/excerpt:\s*\n?\s*"([^"]+)"/)?.[1] ?? "",
    }))
    .filter((post) => post.slug && post.title);
}

function parseServices(src) {
  const block = src.slice(src.indexOf("export const services"));
  return [...block.matchAll(/slug:\s*"([^"]+)"[\s\S]*?title:\s*"([^"]+)"[\s\S]*?summary:\s*\n?\s*"([^"]+)"/g)].map(
    (match) => ({ slug: match[1], title: match[2], summary: match[3] }),
  );
}

const projects = parseProjects(projectsSrc);
const posts = parsePosts(blogSrc);
const services = parseServices(pagesSrc);
const pages = keywords.keywords;
const byTarget = new Map(pages.map((page) => [page.target, page]));

function projectFor(url) {
  return projects.find((project) => project.housesSlug === url || project.landsSlug === url);
}

function city(project) {
  return project.region === "port-harcourt" ? "Port Harcourt" : "Abuja";
}

function placeLine(project) {
  const loc = project.locationBadge || city(project);
  const name = city(project);
  return loc.toLowerCase().includes(name.toLowerCase()) ? loc : `${loc}, ${name}`;
}

function shortAnchor(href) {
  const page = byTarget.get(href);
  if (!page) return { href, anchor: "the related page" };
  if (countWords(page.keyword) <= 8) return { href, anchor: page.keyword };
  const phrase = [...(page.phrases ?? []), ...(page.variants ?? [])].find(
    (item) => countWords(item) >= 2 && countWords(item) <= 8,
  );
  return { href, anchor: phrase || page.keyword };
}

function linkFor(page, project) {
  if (project) {
    const other = page.target === project.housesSlug ? project.landsSlug : project.housesSlug;
    if (other && other !== page.target && byTarget.has(other)) return shortAnchor(other);
  }
  if (page.kind === "estate-houses" || page.kind === "estate-lands") return shortAnchor("/schedule-an-inspection/");
  if (page.target === "/") return shortAnchor("/estates/");
  if (page.target === "/houses/") return shortAnchor("/lands/");
  if (page.target === "/lands/") return shortAnchor("/houses/");
  if (page.target === "/estates/") return shortAnchor("/houses/");
  if (page.target === "/contact-us/") return shortAnchor("/schedule-an-inspection/");
  if (page.target === "/schedule-an-inspection/") return shortAnchor("/contact-us/");
  if (page.target === "/enquiry/") return shortAnchor("/houses/");
  if (page.target === "/faqs/") return shortAnchor("/contact-us/");
  if (page.target === "/our-company/") return shortAnchor("/estates/");
  if (page.target === "/blog/") return shortAnchor("/houses/");
  if (page.kind === "service") return shortAnchor("/our-projects/");
  if (page.kind === "service-index") return shortAnchor("/schedule-an-inspection/");
  if (page.kind === "blog") {
    if (page.target.includes("same-global")) return shortAnchor("/estates/");
    if (page.target.includes("white-city-beverly") || page.target.includes("christmas")) {
      return shortAnchor("/houses-white-city-beverly/");
    }
    return shortAnchor("/houses/");
  }
  return shortAnchor("/estates/");
}

function compose(body, link) {
  const linkSentence = `The linked page covers ${link.anchor}.`;
  const pads = [
    "Book a site inspection to confirm what is currently open.",
    "Call the Jahi office or the Port Harcourt office to arrange that visit.",
  ];
  let parts = body
    .replace(/\s+/g, " ")
    .trim()
    .split(/(?<=\.)\s+/)
    .filter(Boolean);
  while (countWords(`${parts.join(" ")} ${linkSentence}`) > 60 && parts.length > 1) parts.pop();
  for (const pad of pads) {
    if (countWords(`${parts.join(" ")} ${linkSentence}`) >= 40) break;
    if (countWords(`${parts.join(" ")} ${pad} ${linkSentence}`) <= 60) parts.push(pad);
  }
  const plain = `${parts.join(" ")} ${linkSentence}`.replace(/\s+/g, " ").trim();
  const prefix = "The linked page covers ";
  const suffix = ".";
  if (!plain.endsWith(`${prefix}${link.anchor}${suffix}`)) {
    throw new Error(`Anchor missing in composed answer: ${link.anchor}`);
  }
  return {
    answerPlain: plain,
    before: plain.slice(0, plain.length - link.anchor.length - suffix.length),
    after: suffix,
  };
}

function buildEntry(page) {
  const project = projectFor(page.target);
  const link = linkFor(page, project);
  let question = "";
  let body = "";

  if (page.target === "/") {
    question = "What does Beyond Borders sell in Abuja and Port Harcourt?";
    body = `Beyond Borders Real Estate Ltd sells smart homes, Buy and Build packages, and titled land in Abuja and Port Harcourt. The estates include White City, Royal City, Aspen, KingsCity, and Beyond Towers in Jabi. Offices are in Jahi and GRA Phase 2.`;
  } else if (page.target === "/houses/") {
    question = "Which smart homes does Beyond Borders list for sale in Abuja?";
    body = `The houses index lists Beyond Borders smart homes and duplex packages in Abuja, including White City, Royal City, Aspen, KingsCity Davos, Halaand Estate, The White Court, and Beyond Towers in Jabi. Each estate page shows the published unit types and prices. Port Harcourt pages on this site are mainly land.`;
  } else if (page.target === "/lands/") {
    question = "What titled land does Beyond Borders offer in Abuja and Port Harcourt?";
    body = `Beyond Borders sells Buy and Build plots, often 250 to 750 square metres, plus one-hectare land in Abuja and investment plots in Port Harcourt. The price on each estate page is the figure published for that project. Selected estates mention a Christmas promo, and the terms are on those pages.`;
  } else if (page.target === "/estates/") {
    question = "Where are the Beyond Borders estates in Abuja and Port Harcourt?";
    body = `Beyond Borders estates offer smart homes, Buy and Build plots, and titled land in Abuja, including Idu, Kuje, Katampe, Ketti, Lifecamp, Guzape, Jahi, and Beyond Towers in Jabi. Port Harcourt locations named on the site are Igurita, Isiokpo, and Omagwa. Open an estate page for the prices published there.`;
  } else if (page.target === "/our-company/") {
    question = "Who is Beyond Borders Real Estate and what does the company develop?";
    body = `Beyond Borders Real Estate Ltd develops smart homes, Buy and Build packages, and titled land in Abuja and Port Harcourt. Mr. Patrick Sile is Managing Director from 1 September 2026. The about page also states a portfolio across Idu, Kuje, Katampe, Ketti, Lifecamp, Guzape, Jahi, Igurita, Isiokpo, and Omagwa.`;
  } else if (page.target === "/faqs/") {
    question = "What do Beyond Borders buyers usually ask before they reserve a home or plot?";
    body = `The buyer questions cover where Beyond Borders builds, whether you can buy a house or a plot, how fees and payment plans are described, and how to book an inspection. The offices are in Jahi, Abuja and GRA Phase 2, Port Harcourt. A live promo price has to be confirmed on the estate page or during an inspection.`;
  } else if (page.target === "/contact-us/") {
    question = "How do I contact the Beyond Borders offices in Abuja and Port Harcourt?";
    body = `The Abuja office is Plot 84, Victor B.K Crescent, off Garba Idris Street, Jahi. The Port Harcourt office is First Floor, Vine Yard Plaza, 88 Woji Road, GRA Phase 2. Call +234 907 171 1222 in Abuja or +234 902 849 7393 in Port Harcourt, or email info@beyondborders.ng.`;
  } else if (page.target === "/schedule-an-inspection/") {
    question = "How do I book a Beyond Borders site inspection in Abuja or Port Harcourt?";
    body = `Use this page to book a site inspection at a Beyond Borders project in Abuja or Port Harcourt. Choose the estate, a date, and a time. You can also call the Jahi office or the Port Harcourt office if you would rather arrange the visit by phone.`;
  } else if (page.target === "/enquiry/") {
    question = "How do I send a property enquiry to Beyond Borders?";
    body = `The enquiry form asks what you want to buy, your budget, and your purpose. A Beyond Borders consultant follows up with property options in Abuja or Port Harcourt. It is a qualification form, not a reservation, and it does not publish a new price.`;
  } else if (page.target === "/blog/") {
    question = "What does the Beyond Borders blog publish?";
    body = `The blog publishes construction notes and current offers from Beyond Borders, including Christmas prices that the site has published for White City Beverly. Older posts from 2017 and 2018 keep their original addresses. A live estate price still belongs on the estate page.`;
  } else if (page.target === "/our-projects/") {
    question = "What design and construction services does Beyond Borders provide in Abuja?";
    body = `Beyond Borders provides architectural design, general construction, interior design, flooring and roofing, and interior and exterior painting for homes and estates in Abuja. Plot prices, house packages, and inspections stay on the houses and lands pages. Call the Jahi office to arrange a visit.`;
  } else if (page.kind === "service") {
    const service = services.find((item) => page.target.endsWith(`/${item.slug}/`));
    const raw = (service?.summary ?? page.keyword).replace(/\.+$/, "");
    const summary = raw.charAt(0).toLowerCase() + raw.slice(1);
    question = `What does Beyond Borders include in ${service?.title ?? "this service"}?`;
    body = `${service?.title ?? "This service"} from Beyond Borders is ${summary}. The work sits alongside the company's smart homes and land in Abuja. A visit is arranged through the Jahi office.`;
  } else if (page.kind === "blog") {
    const post = posts.find((item) => page.target === `/${item.slug}/`);
    const subject = post?.title ?? page.keyword;
    question = page.target.includes("same-global")
      ? "What is Same Global Estate in Abuja, and is it a Beyond Borders project?"
      : `What does the Beyond Borders note “${subject}” say?`;
    body = post?.excerpt
      ? `${post.excerpt} This note is from Beyond Borders and does not add a price that the post itself does not already state.`
      : `${subject} is a Beyond Borders article. Read the full note on this page before treating any offer as current.`;
  } else if (project) {
    const place = placeLine(project);
    const closed = project.soldOut
      ? `${project.name} is sold out and closed to new allocation, so this release is not open for booking.`
      : `Prices published for this project are on the page and should be confirmed at inspection.`;
    if (project.id === "beyond-towers") {
      question =
        page.kind === "estate-lands"
          ? "What commercial space does Beyond Borders list at Beyond Towers in Jabi?"
          : "What is Beyond Towers in Jabi, Abuja?";
      body =
        page.kind === "estate-lands"
          ? `The Beyond Towers lands page covers retail and commercial space in The Borderless, twin towers in Jabi, Abuja. Residential apartments are described on the homes page. Ask Beyond Borders for current availability.`
          : `Beyond Towers is The Borderless, twin towers in Jabi, Abuja, with residential apartments and a skybridge. This page is the homes listing. Ask Beyond Borders for availability rather than reading a fixed naira price.`;
    } else if (project.id === "cec-ph") {
      question = "What is the International Convention Grounds project in Port Harcourt?";
      body = `International Convention Grounds is an ongoing 14,000-seat church auditorium at Airport Road, Port Harcourt, developed by Beyond Borders Real Estate. The page describes it as a project of Christ Embassy Convention Grounds, Port Harcourt DSP. It is not a house or plot listing.`;
    } else if (project.id === "hectare-abuja") {
      question = "What is Hectare O'Clock land from Beyond Borders in Abuja?";
      body = `Hectare O'Clock is Beyond Borders land for estate development in Abuja, offered as 1 hectare, or 10,000 square metre, parcels. The corridors named on the page include Idu Railway, Katampe Extension, Kuje, and Ketti. The published price for each parcel is on this page.`;
    } else if (page.kind === "estate-lands" || (page.target === project.landsSlug && page.target !== project.housesSlug && page.kind !== "estate-houses")) {
      question = `What plots does Beyond Borders offer at ${project.name}?`;
      body = `${project.name} is a Beyond Borders land release in ${place}. ${project.landSizes ? `Published sizes include ${project.landSizes}.` : `The page describes ${project.houseTypes}.`} ${closed}`;
    } else {
      question = `What homes does Beyond Borders offer at ${project.name}?`;
      body = `${project.name} is a Beyond Borders estate in ${place}. This page lists ${project.houseTypes}. ${closed}`;
    }
  } else {
    question = `What does Beyond Borders publish at ${page.keyword}?`;
    body = `${page.keyword} is a Beyond Borders page about homes, plots, or services in Abuja or Port Harcourt. Use the details on this page, then confirm anything time-sensitive during a site inspection.`;
  }

  const composed = compose(body, link);
  return {
    url: page.target,
    templateType: page.kind,
    question: question.endsWith("?") ? question : `${question}?`,
    before: composed.before,
    after: composed.after,
    link: { href: link.href, anchor: link.anchor },
    answerPlain: composed.answerPlain,
    source: "on-page content",
  };
}

const excluded = [
  { url: "/privacy/", templateType: "privacy", exclusionReason: "legal" },
  { url: "/email-preview/", templateType: "utility", exclusionReason: "noindex" },
];

const included = pages.filter((page) => page.target !== "/privacy/" && page.target !== "/email-preview/");
const generated = included.map((page) => {
  const custom = overrides.pages?.[page.target];
  return custom ? { ...buildEntry(page), ...custom, url: page.target, templateType: page.kind } : buildEntry(page);
});

const problems = [];
const seenQ = new Map();
const seenA = new Map();
for (const entry of generated) {
  const n = countWords(entry.answerPlain);
  entry.wordCount = n;
  if (n < 40 || n > 60) problems.push(`${entry.url} has ${n} words`);
  if (entry.answerPlain.includes("...")) problems.push(`${entry.url} contains an ellipsis`);
  const q = entry.question.toLowerCase();
  const a = entry.answerPlain.toLowerCase();
  if (seenQ.has(q)) problems.push(`Duplicate question ${entry.url} and ${seenQ.get(q)}`);
  if (seenA.has(a)) problems.push(`Duplicate answer ${entry.url} and ${seenA.get(a)}`);
  seenQ.set(q, entry.url);
  seenA.set(a, entry.url);
  if (entry.link && entry.link.href === entry.url) problems.push(`${entry.url} links to itself`);
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}

const pagesOut = Object.fromEntries(generated.map((entry) => [entry.url, entry]));
fs.writeFileSync(outPath, `${JSON.stringify({ sourceHash: hash, updatedAt: today, pages: pagesOut }, null, 2)}\n`);

const manifest = [
  ...generated.map((entry) => ({
    url: entry.url,
    templateType: entry.templateType,
    status: "done",
    exclusionReason: "",
    question: entry.question,
    answer: entry.answerPlain,
    wordCount: entry.wordCount,
    source: entry.source,
    schemaOk: true,
    lastGenerated: today,
  })),
  ...excluded.map((entry) => ({
    url: entry.url,
    templateType: entry.templateType,
    status: "excluded",
    exclusionReason: entry.exclusionReason,
    question: "",
    answer: "",
    wordCount: 0,
    source: "",
    schemaOk: false,
    lastGenerated: today,
  })),
];

fs.writeFileSync(path.join(root, "quick-answer-manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);

function csvCell(value) {
  const text = String(value ?? "");
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}
const header = ["url", "templateType", "status", "exclusionReason", "question", "answer", "wordCount", "source", "schemaOk", "lastGenerated"];
const csv = [header.join(","), ...manifest.map((row) => header.map((key) => csvCell(row[key])).join(","))].join("\n");
fs.writeFileSync(path.join(root, "quick-answer-manifest.csv"), `${csv}\n`);
console.log(`quick answers ${generated.length}, excluded ${excluded.length}`);
