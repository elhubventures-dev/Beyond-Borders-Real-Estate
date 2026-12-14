import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { pageAnswers, services } from "@/content/pages";
import { PageHero, CTABand } from "@/components/sections/ProjectParts";


export const metadata = pageMetadata("/our-projects/");

export default function OurProjectsPage() {
  return (
    <>
      <PageHero
        title={pageAnswers.services.title}
        subtitle={pageAnswers.services.answer}
        crumbs={[
          { name: "Home", path: "/" },
          { name: pageAnswers.services.title, path: "/our-projects/" },
        ]}
      />
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/our-projects/${s.slug}/`}
              className="border border-bb-ink/10 bg-bb-white p-6 transition hover:border-bb-accent"
            >
              <h2 className="font-display text-2xl">{s.title}</h2>
              <p className="mt-2 text-sm text-bb-muted">{s.summary}</p>
            </Link>
          ))}
        </div>
      </section>
      <CTABand />
    </>
  );
}
