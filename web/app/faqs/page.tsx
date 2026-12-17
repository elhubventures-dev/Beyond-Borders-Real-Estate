import { pageMetadata } from "@/lib/metadata";
import { faqs, pageAnswers } from "@/content/pages";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero, CTABand } from "@/components/sections/ProjectParts";
import { prependQuickAnswer } from "@/lib/quickAnswers";
import { faqJsonLd } from "@/lib/schema";


export const metadata = pageMetadata("/faqs/");

export default function FaqsPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(prependQuickAnswer("/faqs/", faqs.flatMap((group) => group.items)))} />
      <PageHero
        title={pageAnswers.faqs.title}
        subtitle={pageAnswers.faqs.answer}
        emitSchema={false}
        crumbs={[
          { name: "Home", path: "/" },
          { name: pageAnswers.faqs.title, path: "/faqs/" },
        ]}
      />
      <section className="mx-auto max-w-3xl px-4 py-12">
        {faqs.map((group) => (
          <div key={group.category} className="mb-12">
            <h2 className="font-display text-2xl">{group.category}</h2>
            <div className="mt-6 space-y-4">
              {group.items.map((item) => (
                <details key={item.q} className="border border-bb-ink/10 bg-bb-white p-4 open:shadow-sm">
                  <summary className="cursor-pointer font-semibold">{item.q}</summary>
                  <p className="mt-3 text-sm leading-relaxed text-bb-muted">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        ))}
      </section>
      <CTABand />
    </>
  );
}
