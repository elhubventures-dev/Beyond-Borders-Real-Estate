import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { getQuickAnswer, quickAnswerFaq } from "@/lib/quickAnswers";
import { faqJsonLd } from "@/lib/schema";

export function QuickAnswer({
  path,
  emitSchema = true,
  wide = false,
}: {
  path: string;
  emitSchema?: boolean;
  wide?: boolean;
}) {
  const answer = getQuickAnswer(path);
  if (!answer) return null;
  const faq = quickAnswerFaq(path);
  const headingId = `quick-answer-${path.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "") || "home"}`;

  const schema = emitSchema && faq ? <JsonLd data={faqJsonLd([faq])} /> : null;
  const card = (
    <>
      <h2 id={headingId} className="font-display text-lg font-medium text-bb-obsidian">
        Quick answer: {answer.question}
      </h2>
      <p className={`text-base leading-relaxed text-slate-700 sm:text-[17px] ${wide ? "mt-2 lg:mt-0" : "mt-2"}`}>
        {answer.before}
        {answer.link ? (
          <Link href={answer.link.href} className="text-bb-bronze-dark underline decoration-bb-bronze/40 underline-offset-2">
            {answer.link.anchor}
          </Link>
        ) : null}
        {answer.after}
      </p>
    </>
  );

  if (wide) {
    return (
      <section className="bg-[#f7faf7]" aria-labelledby={headingId} data-qa-auto="1">
        {schema}
        <div className="mx-auto w-full max-w-7xl px-6 pb-12">
          <div className="grid items-center gap-3 rounded-xl border border-bb-border border-l-4 border-l-bb-bronze bg-bb-cream px-6 py-5 sm:px-8 lg:grid-cols-[minmax(18rem,26rem)_minmax(0,1fr)] lg:gap-10">
            {card}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className="mt-5 rounded-lg border border-bb-border border-l-4 border-l-bb-bronze bg-bb-cream px-4 py-4 sm:px-5"
      aria-labelledby={headingId}
      data-qa-auto="1"
    >
      {schema}
      {card}
    </section>
  );
}
