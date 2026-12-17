import { pageMetadata } from "@/lib/metadata";
import { QuickAnswer } from "@/components/seo/QuickAnswer";
import { FilmInvite } from "@/components/sections/FilmInvite";
import { Hero } from "@/components/sections/Hero";
import { LeadershipAnnouncement } from "@/components/sections/LeadershipAnnouncement";
import { ProjectGrid } from "@/components/sections/ProjectGrid";
import { RecentPosts } from "@/components/sections/RecentPosts";
import { CTABand } from "@/components/sections/ProjectParts";


export const metadata = pageMetadata("/");

export default function HomePage() {
  return (
    <>
      <Hero afterHeading={<QuickAnswer path="/" />} />
      <LeadershipAnnouncement compact />
      <ProjectGrid
        title="Selected communities"
        subtitle="Six current estates. Prices, floor plans, and the rest of the portfolio stay on their own pages."
        featuredIds={["beverly", "savanah", "dallas", "davos", "royal-beverly", "royal-dallas"]}
        showFilters={false}
        showFooter={false}
      />
      <FilmInvite />
      <RecentPosts />
      <CTABand />
    </>
  );
}
