import type { Metadata } from "next";
import { getSeo } from "@/content/seo";
import { site } from "@/content/site";
import { absoluteUrl } from "@/lib/utils";

/** Absolute titles so the root template does not append the brand a second time. */
export function pageMetadata(path: string): Metadata {
  const seo = getSeo(path);
  const canonical = absoluteUrl(seo.path);
  const image = seo.image ?? site.ogImage;

  return {
    title: { absolute: seo.title },
    description: seo.description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      locale: "en_NG",
      siteName: site.name,
      url: canonical,
      title: seo.title,
      description: seo.description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: seo.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [image],
    },
  };
}
