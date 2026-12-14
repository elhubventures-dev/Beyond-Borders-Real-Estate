import {
  adjacency,
  autoEdges,
  depthsFrom,
  inboundCounts,
  pagesFromKeywords,
  readJson,
  templateEdges,
} from "./link-graph.mjs";

const keywords = readJson("keywords.json");
const sources = readJson("outbound-sources.json");
const plan = readJson("link-plan.json");
const pages = pagesFromKeywords(keywords);
const meshPages = pages.filter((page) => page.kind !== "enquiry");
const template = templateEdges(pages);
const autos = autoEdges(plan);
const guaranteed = [...template, ...autos.filter((edge) => edge.type === "related")];
const graph = adjacency(guaranteed);
const inbound = inboundCounts(guaranteed);
const depth = depthsFrom("/", graph);

const problems = [];

for (const page of meshPages) {
  const linksIn = inbound.get(page.target) ?? 0;
  if (linksIn < 3) problems.push(`${page.target} has ${linksIn} inbound links`);
  const hops = depth.get(page.target);
  if (hops == null) problems.push(`${page.target} is not reachable from the homepage`);
  else if (hops > 3) problems.push(`${page.target} is ${hops} clicks from the homepage`);
}

const nodes = meshPages.map((page) => page.target);
for (const source of nodes) {
  const fromHere = depthsFrom(source, graph);
  for (const target of nodes) {
    const hops = fromHere.get(target);
    if (hops == null || hops > 2) {
      problems.push(`${source} to ${target} is ${hops ?? "unreachable"} clicks`);
    }
  }
}

const anchorTargets = new Map();
const exactByTarget = new Map();
for (const [source, page] of Object.entries(plan.pages)) {
  const record = pages.find((item) => item.target === source);
  const contextualCap = record ? Math.min(8, Math.max(1, Math.floor(record.words / 120))) : 8;
  if ((page.contextual?.length ?? 0) > contextualCap) {
    problems.push(`${source} has ${page.contextual.length} contextual links, cap ${contextualCap}`);
  }
  const relatedCount = page.related?.length ?? 0;
  if (record?.kind !== "enquiry" && (relatedCount < 3 || relatedCount > 6)) {
    problems.push(`${source} has ${relatedCount} related links`);
  }
  const outboundCount = page.outbound?.length ?? 0;
  if (page.outboundExcluded) {
    if (outboundCount !== 0) problems.push(`${source} is excluded but still has outbound links`);
  } else if (outboundCount < 2 || outboundCount > 3) {
    problems.push(`${source} has ${outboundCount} outbound links`);
  }
  for (const link of [...(page.related ?? []), ...(page.contextual ?? [])]) {
    if (link.href === source) problems.push(`${source} links to itself`);
  }
  const seen = new Set();
  for (const link of page.related ?? []) {
    if (seen.has(link.href)) problems.push(`${source} repeats ${link.href}`);
    seen.add(link.href);
    const owner = anchorTargets.get(link.anchor.toLowerCase());
    if (owner && owner !== link.href) problems.push(`Anchor "${link.anchor}" points at ${owner} and ${link.href}`);
    anchorTargets.set(link.anchor.toLowerCase(), link.href);
    if (!exactByTarget.has(link.href)) exactByTarget.set(link.href, { exact: 0, total: 0, keyword: "" });
    const bucket = exactByTarget.get(link.href);
    const keyword = pages.find((item) => item.target === link.href);
    bucket.keyword = keyword?.keyword ?? "";
    bucket.total += 1;
    if (link.anchor === keyword?.keyword) bucket.exact += 1;
  }
}

for (const [target, bucket] of exactByTarget) {
  if (bucket.total > 1 && bucket.exact / bucket.total > 0.5) {
    problems.push(`${target} exact anchor share ${bucket.exact}/${bucket.total} for "${bucket.keyword}"`);
  }
}

const keywordPhrases = new Set(
  pages.flatMap((page) => [page.keyword, ...page.variants, ...(page.phrases ?? [])].map((phrase) => phrase.toLowerCase())),
);
for (const page of Object.values(plan.pages)) {
  for (const link of page.outbound ?? []) {
    if (keywordPhrases.has(link.anchor.toLowerCase())) {
      problems.push(`Outbound anchor uses a keyword: ${link.anchor}`);
    }
  }
}

console.log(`pages ${pages.length}, mesh ${meshPages.length}, problems ${problems.length}`);
for (const problem of problems.slice(0, 40)) console.log(" -", problem);
if (problems.length > 40) console.log(` ... ${problems.length - 40} more`);

const live = process.argv.includes("--live");
if (live) {
  const urls = [...sources.sets.land, ...sources.sets.privacy];
  for (const source of urls) {
    try {
      const response = await fetch(source.url, { method: "HEAD", redirect: "follow" });
      console.log(`${response.status} ${source.url}`);
      if (response.status !== 200) problems.push(`${source.url} returned ${response.status}`);
    } catch (error) {
      problems.push(`${source.url} ${error.message}`);
    }
  }
}

if (problems.length) process.exit(1);
console.log("link check passed");
