import Link from "next/link";
import { getPagePlan, normalizePath } from "@/lib/links";

const hidden = new Set(["/enquiry/", "/email-preview/"]);

export function PageMesh({ path }: { path: string }) {
  const target = normalizePath(path);
  if (hidden.has(target) || target.startsWith("/email-preview/")) return null;
  const plan = getPagePlan(target);
  if (!plan) return null;
  if (plan.related.length === 0 && plan.outbound.length === 0) return null;

  return (
    <section className="border-t border-bb-border bg-white" data-autolink="1">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-2 md:py-14">
        {plan.related.length > 0 && (
          <nav aria-label="Related pages">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-bb-bronze">Related</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {plan.related.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    data-autolink="1"
                    className="text-bb-ink underline decoration-bb-bronze/30 underline-offset-2 hover:text-bb-bronze-dark"
                  >
                    {link.anchor}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
        {plan.outbound.length > 0 && (
          <nav aria-label="Official sources">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-bb-bronze">Official sources</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {plan.outbound.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    data-autolink="1"
                    target="_blank"
                    rel="noopener"
                    className="text-bb-ink underline decoration-bb-bronze/30 underline-offset-2 hover:text-bb-bronze-dark"
                  >
                    {link.anchor}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </section>
  );
}
