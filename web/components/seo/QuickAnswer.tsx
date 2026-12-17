import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { getQuickAnswer, quickAnswerFaq } from "@/lib/quickAnswers";
import { faqJsonLd } from "@/lib/schema";

export function QuickAnswer({ path, emitSchema = true }: { path: string; emitSchema?: boolean }) {
  const answer = getQuickAnswer(path);
  if (!answer) return null;
  const faq = quickAnswerFaq(path);
  const headingId = `quick-answer-${path.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "") || "home"}`;

  return (
    <section
      className="mt-5 rounded-lg border border-bb-border border-l-4 border-l-bb-bronze bg-bb-cream px-4 py-4 sm:px-5"
      aria-labelledby={headingId}
      data-qa-auto="1"
    >
      {emitSchema && faq ? <JsonLd data={faqJsonLd([faq])} /> : null}
      <h2 id={headingId} className="font-display text-lg font-medium text-bb-obsidian">
        Quick answer: {answer.question}
      </h2>
      <p className="mt-2 text-base leading-relaxed text-slate-700 sm:text-[17px]">
        {answer.before}
        {answer.link ? (
          <Link href={answer.link.href} className="text-bb-bronze-dark underline decoration-bb-bronze/40 underline-offset-2">
            {answer.link.anchor}
          </Link>
        ) : null}
        {answer.after}
      </p>
    </section>
  );
}
