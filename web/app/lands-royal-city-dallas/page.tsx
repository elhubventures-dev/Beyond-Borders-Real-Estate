import { pageMetadata } from "@/lib/metadata";
import { notFound } from "next/navigation";
import { LandsProjectBody } from "@/components/project/ProjectViews";
import { projects } from "@/content/projects";

const PATH = "/lands-royal-city-dallas/";
const project = projects.find((p) => p.id === "royal-dallas");


export const metadata = pageMetadata(PATH);

export default function Page() {
  if (!project) notFound();
  return <LandsProjectBody project={project} />;
}
