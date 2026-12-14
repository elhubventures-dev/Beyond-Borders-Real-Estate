import { pageMetadata } from "@/lib/metadata";
import { notFound } from "next/navigation";
import { HousesProjectBody } from "@/components/project/ProjectViews";
import { projects } from "@/content/projects";

const PATH = "/houses-christ-embassy-convention/";

export const metadata = pageMetadata(PATH);

export default function Page() {
  const project = projects.find((p) => p.id === "cec-ph");
  if (!project) notFound();
  return <HousesProjectBody project={project} />;
}
