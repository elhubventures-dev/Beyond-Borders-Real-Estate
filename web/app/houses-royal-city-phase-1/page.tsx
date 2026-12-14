import { pageMetadata } from "@/lib/metadata";
﻿import { notFound } from "next/navigation";
import { HousesProjectBody } from "@/components/project/ProjectViews";
import { projects } from "@/content/projects";

const PATH = "/houses-royal-city-phase-1/";
const project = projects.find((p) => p.id === "royal-phase-1");


export const metadata = pageMetadata(PATH);

export default function Page() {
  if (!project) notFound();
  return <HousesProjectBody project={project} />;
}
