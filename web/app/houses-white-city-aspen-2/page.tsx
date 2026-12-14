import { pageMetadata } from "@/lib/metadata";
import { notFound } from "next/navigation";
import { HousesProjectBody } from "@/components/project/ProjectViews";
import { projects } from "@/content/projects";

const PATH = "/houses-white-city-aspen-2/";
const project = projects.find((p) => p.id === "aspen-2");


export const metadata = pageMetadata(PATH);

export default function Page() {
  if (!project) notFound();
  return <HousesProjectBody project={project} />;
}
