import { pageMetadata } from "@/lib/metadata";
import { notFound } from "next/navigation";
import { LandsProjectBody } from "@/components/project/ProjectViews";
import { projects } from "@/content/projects";

const PATH = "/lands-white-city-beverly/";


export const metadata = pageMetadata(PATH);

export default function Page() {
  const project = projects.find((p) => p.id === "beverly");
  if (!project) notFound();
  return <LandsProjectBody project={project} />;
}
