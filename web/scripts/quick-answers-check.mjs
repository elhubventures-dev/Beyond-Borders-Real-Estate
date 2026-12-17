import fs from "fs";
import path from "path";

const root = path.resolve("seo");
const keywords = JSON.parse(fs.readFileSync(path.join(root, "keywords.json"), "utf8"));
const answers = JSON.parse(fs.readFileSync(path.join(root, "quick-answers.json"), "utf8"));
const manifest = JSON.parse(fs.readFileSync(path.join(root, "quick-answer-manifest.json"), "utf8"));

const excluded = new Set(["/privacy/", "/email-preview/"]);
const included = keywords.keywords.map((page) => page.target).filter((url) => !excluded.has(url));
const problems = [];

function words(text) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

const seenQ = new Map();
const seenA = new Map();

for (const url of included) {
  const entry = answers.pages[url];
  if (!entry) {
    problems.push(`Missing quick answer for ${url}`);
    continue;
  }
  const count = words(entry.answerPlain);
  if (count < 40 || count > 60) problems.push(`${url} has ${count} words`);
  if (entry.answerPlain.includes("...")) problems.push(`${url} contains an ellipsis`);
  const linked = `${entry.before}${entry.link?.anchor ?? ""}${entry.after}`;
  if (linked !== entry.answerPlain) problems.push(`${url} answer text does not match its link parts`);
  const question = entry.question.toLowerCase();
  const answer = entry.answerPlain.toLowerCase();
  if (seenQ.has(question)) problems.push(`Duplicate question on ${url} and ${seenQ.get(question)}`);
  if (seenA.has(answer)) problems.push(`Duplicate answer on ${url} and ${seenA.get(answer)}`);
  seenQ.set(question, url);
  seenA.set(answer, url);
  if (entry.link?.href === url) problems.push(`${url} links to itself`);
}

for (const url of excluded) {
  if (answers.pages[url]) problems.push(`Excluded URL has a quick answer: ${url}`);
  const row = manifest.find((item) => item.url === url);
  if (!row || row.status !== "excluded") problems.push(`Excluded URL missing from the manifest: ${url}`);
}

const extra = Object.keys(answers.pages).filter((url) => !included.includes(url));
if (extra.length) problems.push(`Unexpected quick answers: ${extra.join(", ")}`);

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}

console.log(`quick answers ok (${included.length} pages, ${excluded.size} excluded)`);
