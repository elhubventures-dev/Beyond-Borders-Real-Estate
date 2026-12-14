import { pageMetadata } from "@/lib/metadata";
import { pageAnswers } from "@/content/pages";
import { ProjectGrid } from "@/components/sections/ProjectGrid";
import { PageHero, CTABand } from "@/components/sections/ProjectParts";
import { PaymentCalculator } from "@/components/sections/PaymentCalculator";


export const metadata = pageMetadata("/houses/");

export default function HousesPage() {
  return (
    <>
      <PageHero
        title={pageAnswers.houses.title}
        subtitle={pageAnswers.houses.answer}
        crumbs={[
          { name: "Home", path: "/" },
          { name: pageAnswers.houses.title, path: "/houses/" },
        ]}
      />
      <ProjectGrid title="Choose an estate" subtitle="Open a project to see packages and pricing." />
      <PaymentCalculator />
      <CTABand />
    </>
  );
}
