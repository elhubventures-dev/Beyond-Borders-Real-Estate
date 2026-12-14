import { notFound } from "next/navigation";
import { blogPosts, getPost } from "@/content/blog";
import { BlogArticle } from "@/components/blog/BlogArticle";
import { JsonLd } from "@/components/seo/JsonLd";
import { CTABand } from "@/components/sections/ProjectParts";
import { pageMetadata } from "@/lib/metadata";
import { blogPostingJsonLd } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

const allowed = new Set(blogPosts.map((p) => p.slug));

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  if (!allowed.has(slug)) return {};
  return pageMetadata(`/${slug}/`);
}

export default async function RootBlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <>
      <JsonLd data={blogPostingJsonLd(post)} />
      <BlogArticle post={post} posts={blogPosts} />
      <CTABand />
    </>
  );
}
