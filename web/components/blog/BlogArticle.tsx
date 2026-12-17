import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/content/blog";
import { publicImageSize } from "@/lib/public-image";
import { QuickAnswer } from "@/components/seo/QuickAnswer";
import { linkifyText } from "@/lib/linkify";

function formatDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day) return iso;
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function readingMinutes(post: BlogPost) {
  const words = [post.title, post.excerpt, ...post.body].join(" ").trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

export function BlogArticle({ post, posts }: { post: BlogPost; posts: BlogPost[] }) {
  const minutes = readingMinutes(post);
  const linkUsed = new Set<string>();
  const path = `/${post.slug}/`;
  const imageSize = post.image ? publicImageSize(post.image) : null;

  return (
    <div className="border-b border-bb-border bg-white">
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-6 py-12 lg:grid-cols-[minmax(0,1fr)_20.5rem] lg:gap-16 lg:py-16">
        <article>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-bb-bronze-dark">
            <Link href="/blog/" className="hover:text-bb-accent-deep">
              Blog
            </Link>
            <span className="px-2 text-bb-muted-light" aria-hidden>
              /
            </span>
            {post.category}
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-medium tracking-tight text-bb-obsidian sm:text-5xl">
            {post.title}
          </h1>
          <QuickAnswer path={path} />
          <p className="mt-4 text-sm text-slate-600">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span className="px-2 text-bb-muted-light" aria-hidden>
              ·
            </span>
            {minutes} min read
          </p>

          {post.youtubeId ? (
            <div className="mt-8 overflow-hidden rounded-lg border border-bb-border bg-black">
              <div className="aspect-video">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube.com/embed/${post.youtubeId}`}
                  title={post.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            </div>
          ) : (
            post.image && (
              <figure className="mt-8 overflow-hidden rounded-lg border border-bb-border bg-bb-sand">
                <Image
                  src={post.image}
                  alt={post.title}
                  width={imageSize?.width ?? 1600}
                  height={imageSize?.height ?? 900}
                  className="h-auto w-full"
                  style={{ width: "100%", height: "auto" }}
                  sizes="(max-width: 1024px) 100vw, 840px"
                  priority
                />
              </figure>
            )
          )}

          <div className="mt-8 max-w-3xl space-y-5 text-lg leading-8 text-slate-700">
            {post.body.map((paragraph) => (
              <p key={paragraph}>{linkifyText(paragraph, path, linkUsed)}</p>
            ))}
          </div>

          {post.sources && post.sources.length > 0 && (
            <div className="mt-8 max-w-3xl">
              <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-bb-bronze-dark">
                Sources for this place
              </h2>
              <ul className="mt-3 space-y-2 text-base">
                {post.sources.map((source) => (
                  <li key={source.href}>
                    <a
                      href={source.href}
                      target="_blank"
                      rel="noopener"
                      className="text-bb-ink underline decoration-bb-bronze/40 underline-offset-2 hover:text-bb-bronze-dark"
                    >
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {post.cta && (
            <div className="mt-10 max-w-3xl rounded-lg border border-bb-border bg-bb-cream px-6 py-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-bb-bronze-dark">
                Continue
              </p>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
              <Link href={post.cta.href} className="btn-gold mt-5">
                {post.cta.label}
              </Link>
            </div>
          )}
        </article>

        <aside className="lg:sticky lg:top-24" aria-label="More articles">
          <div className="rounded-lg border border-bb-border bg-bb-cream p-5">
            <div className="flex items-end justify-between gap-3 border-b border-bb-border pb-4">
              <h2 className="font-display text-xl text-bb-obsidian">More articles</h2>
              <Link
                href="/blog/"
                className="text-xs font-bold uppercase tracking-wider text-bb-bronze-dark hover:text-bb-accent-deep"
              >
                View all
              </Link>
            </div>
            <ul className="mt-2 max-h-[calc(100vh-9rem)] divide-y divide-bb-border overflow-y-auto">
              {posts.map((item) => {
                const current = item.slug === post.slug;
                return (
                  <li key={item.slug}>
                    <Link
                      href={`/${item.slug}/`}
                      aria-current={current ? "page" : undefined}
                      className={`flex gap-3 py-4 ${current ? "text-bb-obsidian" : "text-slate-700 hover:text-bb-obsidian"}`}
                    >
                      <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded bg-bb-sand">
                        {item.image ? (
                          <Image
                            src={item.image}
                            alt=""
                            fill
                            className="object-cover"
                            sizes="64px"
                          />
                        ) : null}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-bb-bronze-dark">
                          {current ? "Reading now" : item.category}
                        </span>
                        <span className="mt-1 block font-display text-base leading-snug">{item.title}</span>
                        <span className="mt-1 block text-xs text-slate-500">{formatDate(item.date)}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
