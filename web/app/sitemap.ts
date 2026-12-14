import type { MetadataRoute } from "next";
import { blogPosts } from "@/content/blog";
import { contentRevision, sitemapPaths } from "@/content/seo";
import { absoluteUrl } from "@/lib/utils";

const blogDates = new Map(blogPosts.map((post) => [`/${post.slug}/`, post.date]));

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapPaths.map((path) => ({
    url: absoluteUrl(path),
    lastModified: blogDates.get(path) ?? contentRevision,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
