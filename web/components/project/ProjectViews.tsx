import { BrandGallery } from "@/components/sections/BrandGallery";
import { JsonLd } from "@/components/seo/JsonLd";
import { VideoBand } from "@/components/sections/VideoBand";
import { listingJsonLd } from "@/lib/schema";
import {
  CTABand,
  EstateFaqs,
  EstateFees,
  FeatureList,
  InstantGiftCallout,
  ProjectPageHeader,
  UnitPricing,
} from "@/components/sections/ProjectParts";
import type { Project } from "@/content/projects";

function ProjectProgressGallery({ project }: { project: Project }) {
  if (!project.progressGallery?.length) return null;
  return (
    <BrandGallery
      items={project.progressGallery}
      variant="flipbook"
      eyebrow="Project Updates"
      title="Site Progress"
      subtitle={`Live construction at ${project.name} — ${project.distanceBadge}, ${project.locationBadge}. Turn the pages to tour the site.`}
    />
  );
}

function ProjectVideos({ project }: { project: Project }) {
  if (!project.videos?.length) return null;
  return (
    <VideoBand
      eyebrow="Watch The Project"
      title={`${project.shortName} on camera`}
      subtitle={`Walkthroughs and site footage for ${project.name}.`}
      clips={project.videos}
    />
  );
}

export function HousesProjectBody({ project }: { project: Project }) {
  const units = project.houses.length > 0 ? project.houses : (project.lands ?? []);
  const kind = project.houses.length > 0 ? "houses" : "lands";
  const path = kind === "houses" ? project.housesSlug : (project.landsSlug ?? project.housesSlug);
  const linkUsed = new Set<string>();
  return (
    <>
      <JsonLd data={listingJsonLd(project, units, path)} />
      <ProjectPageHeader project={project} kind={kind} linkUsed={linkUsed} />
      <UnitPricing
        title={
          project.catalogTitle ??
          (kind === "houses"
            ? `${project.name} — Residential Residences`
            : `${project.name} — Land Investment Plots`)
        }
        catalogEyebrow={project.catalogEyebrow}
        units={units}
        kind={kind}
        projectName={project.name}
        soldOut={project.soldOut}
        toggleHref={project.soldOut ? undefined : kind === "houses" ? project.landsSlug : undefined}
        toggleLabel={
          kind === "houses" && project.landsSlug
            ? "Explore Available Land Parcels"
            : undefined
        }
      />
      <InstantGiftCallout project={project} />
      <ProjectVideos project={project} />
      <ProjectProgressGallery project={project} />
      <EstateFees project={project} />
      <FeatureList features={project.features} path={path} linkUsed={linkUsed} />
      <EstateFaqs project={project} path={path} />
      {!project.soldOut && <CTABand />}
    </>
  );
}

export function LandsProjectBody({ project }: { project: Project }) {
  const lands = project.lands ?? [];
  const path = project.landsSlug ?? project.housesSlug;
  const linkUsed = new Set<string>();
  return (
    <>
      <JsonLd data={listingJsonLd(project, lands, project.landsSlug ?? project.housesSlug)} />
      <ProjectPageHeader project={project} kind="lands" linkUsed={linkUsed} />
      <UnitPricing
        title={`${project.name} — Demarcated Land Plots`}
        units={lands}
        kind="lands"
        projectName={project.name}
        soldOut={project.soldOut}
        toggleHref={
          project.soldOut || project.housesSlug === project.landsSlug ? undefined : project.housesSlug
        }
        toggleLabel={
          project.housesSlug !== project.landsSlug
            ? "Explore Residential House Units"
            : undefined
        }
      />
      <InstantGiftCallout project={project} />
      <ProjectVideos project={project} />
      <ProjectProgressGallery project={project} />
      <EstateFees project={project} />
      <FeatureList features={project.features} path={path} linkUsed={linkUsed} />
      <EstateFaqs project={project} path={path} />
      {!project.soldOut && <CTABand />}
    </>
  );
}
