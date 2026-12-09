import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/content/blog";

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

export function RecentPosts() {
  const posts = blogPosts.slice(0, 2);

  return (
    <section className="border-t border-bb-border bg-white">
      <div className="mx-auto max-w-7xl px-6 py-14 md:py-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-bb-bronze-dark">From the blog</p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-bb-obsidian sm:text-4xl">
              Recent posts
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Offers, estate notes, and buying guidance from Beyond Borders. The newest pieces are below.
            </p>
          </div>
          <Link
            href="/blog/"
            className="shrink-0 text-xs font-bold uppercase tracking-[0.14em] text-bb-bronze-dark hover:text-bb-accent-deep"
          >
            Visit the blog →
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <article key={post.slug} className="architectural-card overflow-hidden rounded-lg">
              {post.image && (
                <Link href={`/${post.slug}/`} className="relative block aspect-[16/10] overflow-hidden bg-bb-sand">
                  <Image
                    src={post.image}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 36rem"
                  />
                </Link>
              )}
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-bb-muted">
                  {post.category} · {formatDate(post.date)}
                </p>
                <h3 className="mt-2 font-display text-xl text-bb-obsidian">
                  <Link href={`/${post.slug}/`} className="hover:text-bb-bronze-dark">
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
