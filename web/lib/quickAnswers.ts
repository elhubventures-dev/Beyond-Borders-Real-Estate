import generated from "@/seo/quick-answers.json";

export type QuickAnswerRecord = {
  url: string;
  question: string;
  before: string;
  after: string;
  answerPlain: string;
  link: { href: string; anchor: string } | null;
};

const pages = generated.pages as Record<string, QuickAnswerRecord>;

export function getQuickAnswer(path: string): QuickAnswerRecord | null {
  const key = path === "/" || path.endsWith("/") ? path : `${path}/`;
  return pages[key] ?? null;
}

export function quickAnswerFaq(path: string): { q: string; a: string } | null {
  const answer = getQuickAnswer(path);
  if (!answer) return null;
  return { q: `Quick answer: ${answer.question}`, a: answer.answerPlain };
}

export function prependQuickAnswer(path: string, items: { q: string; a: string }[]) {
  const first = quickAnswerFaq(path);
  return first ? [first, ...items] : items;
}
