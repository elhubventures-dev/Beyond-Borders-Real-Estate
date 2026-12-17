import { pageMetadata } from "@/lib/metadata";
import { notFound } from "next/navigation";
import { services } from "@/content/pages";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero, CTABand } from "@/components/sections/ProjectParts";
import { serviceJsonLd } from "@/lib/schema";

const slug = "general-construction";
const service = services.find((s) => s.slug === slug);
const PATH = `/our-projects/${slug}/`;

export const metadata = pageMetadata(PATH);

export default function Page() {
  if (!service) notFound();
  return (
    <>
      <JsonLd data={serviceJsonLd(service)} />
      <PageHero title={service.title} subtitle={service.summary} path={PATH} />
      <section className="mx-auto max-w-3xl px-4 py-12">
        <p className="text-lg leading-relaxed text-bb-muted">{service.body}</p>
      </section>
      <CTABand />
    </>
  );
}
