import { pageMetadata } from "@/lib/metadata";
﻿import { notFound } from "next/navigation";
import { HousesProjectBody } from "@/components/project/ProjectViews";
import { projects } from "@/content/projects";

const PATH = "/houses-beyond-borders-lifecamp/";
const project = projects.find((p) => p.id === "lifecamp");


export const metadata = pageMetadata(PATH);

export default function Page() {
  if (!project) notFound();
  return <HousesProjectBody project={project} />;
}
