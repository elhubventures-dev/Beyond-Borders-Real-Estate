import fs from "fs";
import path from "path";

export const root = path.resolve("seo");

export function readJson(name) {
  return JSON.parse(fs.readFileSync(path.join(root, name), "utf8"));
}

export function normalize(urlPath) {
  if (!urlPath || urlPath === "/") return "/";
  const clean = urlPath.split("?")[0];
  return clean.endsWith("/") ? clean : `${clean}/`;
}

export function pagesFromKeywords(doc) {
  return doc.keywords.map((entry) => ({
    ...entry,
    target: normalize(entry.target),
    pair: entry.pair ? normalize(entry.pair) : null,
  }));
}

export function byTarget(pages) {
  return new Map(pages.map((page) => [page.target, page]));
}

const FOOTER = [
  "/",
  "/our-company/",
  "/estates/",
  "/houses/",
  "/lands/",
  "/contact-us/",
  "/our-projects/",
  "/faqs/",
  "/blog/",
  "/schedule-an-inspection/",
  "/privacy/",
];

export function hasChrome(page) {
  return page.kind !== "enquiry";
}

/** Crawlable links that already exist in server HTML, separate from the generated mesh. */
export function templateEdges(pages) {
  const edges = [];
  const chromed = pages.filter(hasChrome).map((page) => page.target);
  for (const source of chromed) {
    for (const target of FOOTER) {
      if (source !== target) edges.push({ source, target, type: "nav" });
    }
  }
  const listedOnHouses = pages.filter(
    (page) =>
      (page.kind === "estate-houses" || page.kind === "estate-lands") && !page.soldOut,
  );
  for (const page of listedOnHouses) {
    edges.push({ source: "/houses/", target: page.target, type: "hub" });
  }
  for (const page of pages.filter((item) => item.kind === "estate-lands" && !item.soldOut)) {
    edges.push({ source: "/lands/", target: page.target, type: "hub" });
  }
  for (const page of pages.filter((item) => item.kind === "blog")) {
    edges.push({ source: "/blog/", target: page.target, type: "hub" });
  }
  for (const page of pages.filter((item) => item.kind === "service")) {
    edges.push({ source: "/our-projects/", target: page.target, type: "hub" });
  }
  return edges;
}

export function autoEdges(plan) {
  const edges = [];
  for (const [source, page] of Object.entries(plan.pages)) {
    for (const link of page.related ?? []) {
      edges.push({ source, target: link.href, type: "related" });
    }
    for (const link of page.contextual ?? []) {
      edges.push({ source, target: link.href, type: "contextual" });
    }
  }
  return edges;
}

export function adjacency(edges) {
  const map = new Map();
  for (const edge of edges) {
    if (!map.has(edge.source)) map.set(edge.source, new Set());
    map.get(edge.source).add(edge.target);
  }
  return map;
}

export function inboundCounts(edges) {
  const counts = new Map();
  for (const edge of edges) {
    counts.set(edge.target, (counts.get(edge.target) ?? 0) + 1);
  }
  return counts;
}

export function depthsFrom(start, graph) {
  const depth = new Map([[start, 0]]);
  const queue = [start];
  while (queue.length) {
    const current = queue.shift();
    for (const next of graph.get(current) ?? []) {
      if (depth.has(next)) continue;
      depth.set(next, depth.get(current) + 1);
      queue.push(next);
    }
  }
  return depth;
}
