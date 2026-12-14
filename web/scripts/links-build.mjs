import crypto from "crypto";
import fs from "fs";
import path from "path";
import {
  adjacency,
  autoEdges,
  byTarget,
  depthsFrom,
  hasChrome,
  inboundCounts,
  pagesFromKeywords,
  readJson,
  root,
  templateEdges,
} from "./link-graph.mjs";

const keywordsDoc = readJson("keywords.json");
const sourcesDoc = readJson("outbound-sources.json");
const pages = pagesFromKeywords(keywordsDoc);
const pagesByTarget = byTarget(pages);
const force = process.argv.includes("--force");

const hash = crypto
  .createHash("sha256")
  .update(JSON.stringify({ keywords: keywordsDoc, sources: sourcesDoc }))
  .digest("hex");

const planPath = path.join(root, "link-plan.json");
if (!force && fs.existsSync(planPath)) {
  const current = JSON.parse(fs.readFileSync(planPath, "utf8"));
  if (current.keywordHash === hash) {
    console.log("link plan unchanged");
    process.exit(0);
  }
}

const excludedOutbound = new Set(sourcesDoc.excluded.map((item) => item.path));
const skipMesh = new Set(["/enquiry/", "/email-preview/"]);

function capFor(page) {
  return Math.min(8, Math.max(1, Math.floor(page.words / 120)));
}

function phrasesFor(page) {
  return [...new Set(page.phrases?.length ? page.phrases : [page.keyword, ...page.variants])];
}

function contextualTargets(page) {
  const picked = [];
  const seen = new Set([page.target]);
  const add = (target) => {
    if (!target || seen.has(target) || !pagesByTarget.has(target)) return;
    seen.add(target);
    picked.push(target);
  };
  add(page.pair);
  const christmas =
    page.target === "/white-city-beverly-christmas-promo/" ||
    page.target === "/white-city-beverly-silver-christmas-promo/";
  if (christmas || page.cluster === "idu") {
    add("/houses-white-city-beverly/");
    add("/lands-white-city-beverly/");
  }
  if (page.target === "/houses/" || page.target === "/estates/") add("/houses-beyond-towers/");
  if (page.target === "/estates/") add("/lands-kingscity-manhattan/");
  if (page.kind === "estate-houses") add("/houses/");
  if (page.kind === "estate-lands") add("/lands/");
  if (page.kind === "blog") add("/blog/");
  if (page.kind === "service") add("/our-projects/");
  for (const hub of ["/houses/", "/lands/", "/estates/", "/faqs/", "/schedule-an-inspection/"]) add(hub);
  const clusterMates = pages
    .filter((item) => item.cluster === page.cluster && item.target !== page.target)
    .sort((a, b) => a.priority - b.priority || a.target.localeCompare(b.target));
  for (const mate of clusterMates) add(mate.target);
  return picked.slice(0, capFor(page));
}

function relatedTargets(page, contextual) {
  const blocked = new Set([page.target, ...contextual]);
  const picked = [];
  const add = (target) => {
    if (!target || blocked.has(target) || picked.includes(target) || !pagesByTarget.has(target)) return;
    if (picked.length >= 4) return;
    picked.push(target);
  };
  if (page.target !== "/") add("/");
  const rotated = (list) => {
    const sorted = [...list].sort((a, b) => a.target.localeCompare(b.target));
    const start = sorted.findIndex((item) => item.target > page.target);
    const offset = start === -1 ? 0 : start;
    for (let index = 0; index < sorted.length; index += 1) {
      add(sorted[(offset + index) % sorted.length].target);
    }
  };
  rotated(pages.filter((item) => item.cluster === page.cluster && item.target !== page.target));
  rotated(pages.filter((item) => item.target !== page.target));
  return picked;
}

function forceRelated(source, targets) {
  const page = draft[source];
  if (!page) return;
  const required = targets.filter((target) => target !== source && !page.contextual.some((link) => link.href === target));
  const keep = page.related.filter((link) => !required.includes(link.href));
  page.related = [
    ...required.map((href) => ({ href })),
    ...keep,
  ].slice(0, 6);
}

function outboundFor(page) {
  if (excludedOutbound.has(page.target)) {
    const reason = sourcesDoc.excluded.find((item) => item.path === page.target)?.reason ?? "Excluded.";
    return { outbound: [], outboundExcluded: reason };
  }
  const set = page.kind === "privacy" ? sourcesDoc.sets.privacy : sourcesDoc.sets.land;
  return {
    outbound: set.map((source) => ({
      href: source.url,
      anchor: source.anchor,
    })),
    outboundExcluded: null,
  };
}

const draft = {};
for (const page of pages) {
  if (skipMesh.has(page.target)) {
    draft[page.target] = {
      contextual: [],
      related: [],
      outbound: [],
      outboundExcluded: page.kind === "enquiry"
        ? "Focused landing page. Links point here from other pages; this page does not render the mesh."
        : "Noindex preview.",
    };
    continue;
  }
  const contextual = contextualTargets(page);
  const related = relatedTargets(page, contextual);
  draft[page.target] = {
    contextual: contextual.map((href) => ({ href, phrases: phrasesFor(pagesByTarget.get(href)) })),
    related: related.map((href) => ({ href })),
    ...outboundFor(page),
  };
}

function edgesFromDraft() {
  const plan = { pages: draft };
  return [...templateEdges(pages), ...autoEdges(plan).filter((edge) => edge.type === "related")];
}

function addRelated(source, target) {
  const page = draft[source];
  if (!page || page.related.length >= 6) return false;
  if (page.related.some((link) => link.href === target)) return false;
  if (page.contextual.some((link) => link.href === target)) return false;
  if (source === target) return false;
  page.related.push({ href: target });
  return true;
}

function repair() {
  const chromed = pages.filter((page) => hasChrome(page) && !skipMesh.has(page.target));
  for (let pass = 0; pass < 8; pass += 1) {
    const counts = inboundCounts(edgesFromDraft());
    const needy = chromed
      .filter((page) => (counts.get(page.target) ?? 0) < 3)
      .sort((a, b) => a.priority - b.priority);
    if (needy.length === 0) break;
    let progressed = false;
    for (const page of needy) {
      const donors = chromed
        .filter((donor) => donor.target !== page.target && draft[donor.target].related.length < 6)
        .sort((a, b) => {
          const aCore = a.cluster === "hub" ? 0 : 1;
          const bCore = b.cluster === "hub" ? 0 : 1;
          return aCore - bCore || draft[a.target].related.length - draft[b.target].related.length;
        });
      for (const donor of donors) {
        if ((inboundCounts(edgesFromDraft()).get(page.target) ?? 0) >= 3) break;
        if (addRelated(donor.target, page.target)) progressed = true;
      }
    }
    if (!progressed) break;
  }

  for (let pass = 0; pass < 6; pass += 1) {
    const depth = depthsFrom("/", adjacency(edgesFromDraft()));
    const far = chromed.filter((page) => (depth.get(page.target) ?? 99) > 3);
    if (far.length === 0) break;
    const donors = chromed
      .filter((page) => (depth.get(page.target) ?? 99) <= 1 && draft[page.target].related.length < 6)
      .sort((a, b) => draft[a.target].related.length - draft[b.target].related.length);
    let progressed = false;
    for (const page of far) {
      for (const donor of donors) {
        if (addRelated(donor.target, page.target)) {
          progressed = true;
          break;
        }
      }
    }
    if (!progressed) break;
  }
}

const soldOutTargets = pages.filter((item) => item.soldOut).map((item) => item.target);
for (const source of ["/", "/estates/", "/contact-us/"]) forceRelated(source, soldOutTargets);
for (const source of ["/contact-us/", "/faqs/", "/blog/"]) forceRelated(source, ["/enquiry/"]);

repair();

const pairs = [];
for (const [source, page] of Object.entries(draft)) {
  page.related.forEach((link, index) => {
    pairs.push({ source, link, index, slot: "related" });
  });
}
const grouped = new Map();
for (const pair of pairs) {
  if (!grouped.has(pair.link.href)) grouped.set(pair.link.href, []);
  grouped.get(pair.link.href).push(pair);
}
for (const [target, list] of grouped) {
  const keyword = pagesByTarget.get(target);
  const primary = keyword?.keyword ?? target;
  const variants = keyword?.variants?.length ? keyword.variants : [primary];
  list.sort((a, b) => a.source.localeCompare(b.source) || a.index - b.index);
  const exactBudget = Math.round(list.length * 0.45);
  list.forEach((pair, index) => {
    pair.link.anchor = index < exactBudget ? primary : variants[(index - exactBudget) % variants.length];
  });
}

for (const page of Object.values(draft)) {
  page.related.sort((a, b) => a.href.localeCompare(b.href) || a.anchor.localeCompare(b.anchor));
  page.contextual.sort((a, b) => a.href.localeCompare(b.href));
}

const orderedPages = Object.fromEntries(Object.entries(draft).sort(([a], [b]) => a.localeCompare(b)));
const plan = {
  mode: keywordsDoc.mode,
  keywordHash: hash,
  pages: orderedPages,
};

fs.writeFileSync(planPath, `${JSON.stringify(plan, null, 2)}\n`);
console.log(`wrote ${Object.keys(orderedPages).length} pages`);
