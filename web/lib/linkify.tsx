import Link from "next/link";
import type { ReactNode } from "react";
import { getPagePlan } from "@/lib/links";

const word = /[\p{L}\p{N}]/u;

function isBoundary(text: string, index: number, length: number) {
  const before = index === 0 ? "" : text[index - 1];
  const after = text[index + length] ?? "";
  if (before && word.test(before)) return false;
  if (after && word.test(after)) return false;
  return true;
}

/** Wrap the first unused planned phrase already present in the text. */
export function linkifyText(
  text: string,
  path: string,
  used: Set<string> = new Set(),
  className = "underline decoration-bb-bronze/40 underline-offset-2 hover:text-bb-bronze-dark",
): ReactNode {
  const plan = getPagePlan(path);
  const candidates = (plan?.contextual ?? [])
    .flatMap((link) => (link.phrases ?? []).map((phrase) => ({ phrase, href: link.href })))
    .filter((candidate) => candidate.phrase && !used.has(candidate.href));
  if (!candidates.length) return text;

  const lower = text.toLowerCase();
  const nodes: ReactNode[] = [];
  let cursor = 0;

  while (cursor < text.length) {
    let best: { index: number; length: number; href: string } | null = null;
    for (const candidate of candidates) {
      if (used.has(candidate.href)) continue;
      const needle = candidate.phrase.toLowerCase();
      let from = cursor;
      while (from < text.length) {
        const index = lower.indexOf(needle, from);
        if (index === -1) break;
        if (isBoundary(text, index, needle.length)) {
          if (
            !best ||
            index < best.index ||
            (index === best.index && needle.length > best.length)
          ) {
            best = { index, length: needle.length, href: candidate.href };
          }
          break;
        }
        from = index + 1;
      }
    }
    if (!best) {
      nodes.push(text.slice(cursor));
      break;
    }
    if (best.index > cursor) nodes.push(text.slice(cursor, best.index));
    nodes.push(
      <Link
        key={`${best.href}-${best.index}`}
        href={best.href}
        data-autolink="1"
        className={className}
      >
        {text.slice(best.index, best.index + best.length)}
      </Link>,
    );
    used.add(best.href);
    cursor = best.index + best.length;
  }

  if (nodes.length === 0) return text;
  return nodes;
}
