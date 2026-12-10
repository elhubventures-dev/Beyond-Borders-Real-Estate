"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { projects, type Project } from "@/content/projects";
import { HoverPopImage } from "@/components/ui/HoverPopImage";
import { site } from "@/content/site";

type FilterTab = "all" | "houses" | "lands";

export function ProjectGrid({
  title = "Master-Planned Communities",
  subtitle = "Architecturally planned residential estates and land investments across Abuja and Port Harcourt. Built for capital preservation and refined family living.",
  limit,
  featuredIds,
  showFilters = true,
  showFooter = true,
}: {
  title?: string;
  subtitle?: string;
  limit?: number;
  featuredIds?: string[];
  showFilters?: boolean;
  showFooter?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [choice, setChoice] = useState<Project | null>(null);
  const closeChoice = useCallback(() => setChoice(null), []);

    const openCard = (project: Project) => {
    if (project.soldOut) return;
    const houses = project.houses.length > 0;
    const landsDistinct = Boolean(
      project.lands?.length && project.landsSlug && project.landsSlug !== project.housesSlug,
    );
    if (houses && landsDistinct) {
      setChoice(project);
      return;
    }
    router.push(houses ? project.housesSlug : project.landsSlug || project.housesSlug);
  };

  const listedProjects = featuredIds
    ? featuredIds.flatMap((id) => {
        const project = projects.find((item) => item.id === id);
        return project ? [project] : [];
      })
    : projects;

  const filteredProjects = listedProjects
    .filter((p) => {
      if (activeTab === "all") return true;
      if (activeTab === "houses") return p.houses && p.houses.length > 0;
      if (activeTab === "lands") return p.lands && p.lands.length > 0;
      return true;
    })
    .slice(0, limit ?? listedProjects.length);

  return (
    <section className="relative mx-auto max-w-7xl px-6 py-20 md:py-28">
      {/* Header and Filter Tabs */}
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end border-b border-bb-border pb-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-bb-bronze-dark mb-2">
            <span>Portfolio Showcase</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-bb-obsidian">
            {title}
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">{subtitle}</p>
        </div>

        {showFilters && (
        <div className="flex shrink-0 items-center rounded-lg border border-bb-border bg-white p-1 shadow-sm">
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className={`rounded-md px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === "all"
                ? "bg-bb-obsidian text-white shadow-sm"
                : "text-slate-600 hover:text-bb-obsidian hover:bg-slate-50"
            }`}
          >
            All Estates ({projects.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("houses")}
            className={`rounded-md px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === "houses"
                ? "bg-bb-obsidian text-white shadow-sm"
                : "text-slate-600 hover:text-bb-obsidian hover:bg-slate-50"
            }`}
          >
            Houses & Duplexes
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("lands")}
            className={`rounded-md px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === "lands"
                ? "bg-bb-obsidian text-white shadow-sm"
                : "text-slate-600 hover:text-bb-obsidian hover:bg-slate-50"
            }`}
          >
            Land Plots
          </button>
        </div>
        )}
      </div>

      {/* Grid of Elevated Property Cards */}
      <motion.div layout className="mt-12 grid gap-8 overflow-visible sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence>
          {filteredProjects.map((project, i) => {
            const meta = {
              locationBadge: project.locationBadge,
              distanceBadge: project.distanceBadge,
              startingHouse: project.startingHouse,
              startingLand: project.startingLand,
              houseTypes: project.houseTypes,
              landSizes: project.landSizes,
            };
            const hasHouses = project.houses.length > 0;
            const hasLands = Boolean(project.lands?.length);
            const soldOut = project.soldOut === true;

            return (
              <motion.article
                id={`project-${project.id}`}
                layout={reduceMotion ? false : "position"}
                key={project.id}
                initial={false}
                animate={{ opacity: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0 }}
                transition={reduceMotion ? { duration: 0 } : { duration: 0.28, delay: i * 0.04 }}
                className="architectural-card group relative z-0 flex scroll-mt-40 flex-col overflow-visible rounded-lg"
              >
                {/* Media Image Frame with Badges — pop-out only on this section */}
                <div className={`group/media relative z-0 ${soldOut ? "" : "hover:z-40"}`}>
                  <div className={soldOut ? "pointer-events-none grayscale" : undefined}>
                    <HoverPopImage
                      src={project.cardImage}
                      alt={project.name}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      onClick={soldOut ? undefined : () => openCard(project)}
                    />
                  </div>
                  <div className={`pointer-events-none absolute inset-0 z-[5] bg-gradient-to-t from-transparent via-transparent to-black/15 ${soldOut ? "" : "transition-opacity duration-700 group-hover/media:opacity-40"}`} />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[6] h-32 bg-gradient-to-t from-black from-25% via-black/75 to-transparent" />
                  {soldOut && (
                    <div className="pointer-events-none absolute right-0 top-0 z-20 h-28 w-28 overflow-hidden">
                      <span className="absolute left-[-18%] top-[26px] w-[170%] rotate-45 border-y border-[#c4a574]/80 bg-[#0b0f17] py-1.5 text-center text-[10px] font-bold uppercase tracking-[0.22em] text-[#f5f8f5] shadow-[0_10px_18px_-10px_rgba(11,15,23,0.85)]">
                        Sold out
                      </span>
                    </div>
                  )}

                  <div className={`pointer-events-none absolute bottom-3.5 left-3.5 right-3.5 z-10 flex items-end justify-between ${soldOut ? "" : "transition-opacity duration-700 group-hover/media:opacity-0"}`}>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-bb-bronze-light">
                        {soldOut ? "Allocation" : "Starting From"}
                      </span>
                      <p className="font-display text-xl font-medium text-white drop-shadow-sm">
                        {soldOut ? "Fully allocated" : meta.startingHouse}
                      </p>
                    </div>
                    {!soldOut && meta.startingLand && (
                      <div className="text-right">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-300">
                          Land From
                        </span>
                        <p className="text-sm font-semibold text-white">{meta.startingLand}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    {soldOut ? (
                      <h3 className="font-display text-2xl font-medium text-bb-obsidian">
                        {project.cardTitle ?? project.name}
                      </h3>
                    ) : (
                      <h3 className="font-display text-2xl font-medium text-bb-obsidian">
                        <button
                          type="button"
                          onClick={() => openCard(project)}
                          className="text-left transition-colors hover:text-bb-bronze-dark"
                        >
                          {project.cardTitle ?? project.name}
                        </button>
                      </h3>
                    )}

                    {/* Features and Specs */}
                    <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                      <div className="flex items-center gap-2">
                        <svg className="h-4 w-4 shrink-0 text-bb-bronze" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                        <span className="font-medium text-slate-800">{meta.houseTypes}</span>
                      </div>
                      {meta.landSizes && (
                        <div className="flex items-center gap-2">
                          <svg className="h-4 w-4 shrink-0 text-bb-bronze" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                          </svg>
                          <span>{meta.landSizes}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-2">
                        <svg className="h-4 w-4 shrink-0 text-bb-bronze" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                        <span>CCTV • 24/7 Security • Paved Road Network</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <svg className="h-4 w-4 shrink-0 text-bb-bronze" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span className="font-medium text-slate-800">
                          {meta.locationBadge}
                          {meta.distanceBadge ? ` • ${meta.distanceBadge}` : ""}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="mt-6 pt-5 border-t border-bb-border flex items-center justify-between gap-3">
                    {soldOut ? (
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                        Closed to new allocation
                      </p>
                    ) : (
                      <>
                        <div className="flex items-center gap-2 text-xs font-semibold">
                          {hasHouses && (
                            <Link
                              href={project.housesSlug}
                              className="rounded border border-bb-obsidian/20 bg-slate-50 px-3 py-1.5 text-bb-obsidian transition hover:bg-bb-obsidian hover:!text-white"
                            >
                              Houses
                            </Link>
                          )}
                          {hasLands && project.landsSlug && (
                            <Link
                              href={project.landsSlug}
                              className="rounded border border-bb-border px-3 py-1.5 text-slate-600 transition hover:bg-slate-100 hover:text-bb-obsidian"
                            >
                              {hasHouses ? "Lands" : "Plots"}
                            </Link>
                          )}
                        </div>

                        <Link
                          href="/schedule-an-inspection/"
                          className="text-xs font-bold text-bb-bronze-dark hover:underline flex items-center gap-1"
                        >
                          <span>Book Tour</span>
                          <span>→</span>
                        </Link>
                      </>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>

      <EstateChoiceDialog project={choice} onClose={closeChoice} />

      {limit && (
        <div className="mt-12 flex justify-center">
          <Link href="/estates/" className="btn-primary !text-xs !uppercase !tracking-wider">
            View the full portfolio
          </Link>
        </div>
      )}

      {showFooter && (
      <div className="mt-16 rounded-xl border border-bb-border bg-white p-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-bb-bronze">
            Bespoke Architectural Development
          </span>
          <h3 className="font-display text-2xl font-medium text-bb-obsidian mt-1">
            Looking for custom floor plan reconfiguration or corporate land acquisition?
          </h3>
          <p className="text-sm text-slate-600 mt-1">
            Our in-house architecture and civil engineering team provides site verification and turnkey project management.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-4">
          <Link href="/schedule-an-inspection/" className="btn-primary !text-xs !uppercase !tracking-wider">
            Schedule Site Meeting
          </Link>
          <a
            href={`https://wa.me/${site.whatsapp}?text=Hello%20Beyond%20Borders,%20I%20have%20a%20custom%20real%20estate%20inquiry.`}
            target="_blank"
            rel="noreferrer"
            className="btn-outline !text-xs !uppercase !tracking-wider"
          >
            Direct WhatsApp
          </a>
        </div>
      </div>
      )}
    </section>
  );
}

function EstateChoiceDialog({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const titleId = useId();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!project) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  if (!mounted || !project?.landsSlug) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-[#0b0f17]/70 p-4 sm:items-center"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-[0_28px_70px_-24px_rgba(11,15,23,0.55)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-bb-bronze">
              Open this estate
            </p>
            <h2 id={titleId} className="mt-1 font-display text-2xl font-medium text-bb-obsidian">
              {project.cardTitle ?? project.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-bb-border px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-500 hover:text-bb-obsidian"
          >
            Close
          </button>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-slate-500">
          This estate has houses and land. Choose which one to view.
        </p>
        <div className="mt-5 grid gap-3">
          <Link
            href={project.housesSlug}
            onClick={onClose}
            className="rounded-xl border border-bb-border bg-bb-cream px-4 py-4 transition hover:border-bb-bronze"
          >
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-bb-bronze-dark">
              Houses
            </span>
            <span className="mt-1 block font-display text-xl text-bb-obsidian">Residential</span>
            <span className="mt-1 block text-sm text-slate-500">From {project.startingHouse}</span>
          </Link>
          <Link
            href={project.landsSlug}
            onClick={onClose}
            className="rounded-xl border border-bb-border px-4 py-4 transition hover:border-bb-bronze"
          >
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-bb-bronze-dark">
              Lands
            </span>
            <span className="mt-1 block font-display text-xl text-bb-obsidian">Plots and parcels</span>
            <span className="mt-1 block text-sm text-slate-500">
              From {project.startingLand ?? project.startingHouse}
            </span>
          </Link>
        </div>
      </div>
    </div>,
    document.body,
  );
}
