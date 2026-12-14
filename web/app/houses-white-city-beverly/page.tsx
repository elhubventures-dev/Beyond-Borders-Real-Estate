import { pageMetadata } from "@/lib/metadata";
import { notFound } from "next/navigation";
import { HousesProjectBody } from "@/components/project/ProjectViews";
import { projects } from "@/content/projects";

const PATH = "/houses-white-city-beverly/";


export const metadata = pageMetadata(PATH);

export default function Page() {
  const project = projects.find((p) => p.id === "beverly");
  if (!project) notFound();
  return <HousesProjectBody project={project} />;
}
