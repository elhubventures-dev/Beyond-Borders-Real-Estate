import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogPosts, getPost } from "@/content/blog";
import { BlogArticle } from "@/components/blog/BlogArticle";
import { CTABand } from "@/components/sections/ProjectParts";
import { getSeo } from "@/content/seo";
import { absoluteUrl } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

const allowed = new Set(blogPosts.map((p) => p.slug));

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!allowed.has(slug)) return {};
  const seo = getSeo(`/${slug}/`);
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: absoluteUrl(`/${slug}/`) },
  };
}

export default async function RootBlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <>
      <BlogArticle post={post} posts={blogPosts} />
      <CTABand />
    </>
  );
}
