import type { Metadata } from "next";
import Image from "next/image";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { getSeo } from "@/content/seo";
import { site } from "@/content/site";
import { absoluteUrl } from "@/lib/utils";

const PATH = "/enquiry/";
const seo = getSeo(PATH);

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  alternates: { canonical: absoluteUrl(PATH) },
};

export default function EnquiryPage() {
  return (
    <section className="bg-bb-cream">
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <header className="mb-8 text-center">
          <Image
            src={site.logo}
            alt={site.legalName}
            width={220}
            height={64}
            className="mx-auto h-14 w-auto"
            priority
          />
          <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.28em] text-bb-bronze-dark">
            {site.legalName}
          </p>
          <h1 className="mt-3 font-display text-3xl font-medium tracking-tight text-bb-obsidian sm:text-4xl">
            Real Estate Enquiry & Buyer Qualification
          </h1>
          <p className="mt-3 font-display text-xl text-bb-bronze-dark">Achieving More</p>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-600">
            Thank you for your interest in our real estate investment opportunities. Kindly complete this short form to
            help us understand your needs and provide suitable property options.
          </p>
          <p className="mt-5 text-xs font-semibold tracking-wide text-slate-500">
            <a className="hover:text-bb-obsidian" href={`tel:${site.phone.replace(/\s/g, "")}`}>
              {site.phone}
            </a>
            <span className="mx-2 text-bb-border">·</span>
            <a className="hover:text-bb-obsidian" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </p>
        </header>
        <EnquiryForm />
      </div>
    </section>
  );
}
