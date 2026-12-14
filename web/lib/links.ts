import plan from "@/seo/link-plan.json";

export type PlannedLink = {
  href: string;
  anchor?: string;
  phrases?: string[];
};

export type PagePlan = {
  contextual: PlannedLink[];
  related: PlannedLink[];
  outbound: PlannedLink[];
  outboundExcluded: string | null;
};

const pages = plan.pages as Record<string, PagePlan>;

export function normalizePath(urlPath: string) {
  if (!urlPath || urlPath === "/") return "/";
  const clean = urlPath.split("?")[0];
  return clean.endsWith("/") ? clean : `${clean}/`;
}

export function getPagePlan(urlPath: string): PagePlan | null {
  return pages[normalizePath(urlPath)] ?? null;
}
