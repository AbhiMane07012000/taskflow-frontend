import { ProjectDetails } from "@/components/projects/project-details";

export const instant = false;

interface ProjectRouteProps {
  params: Promise<{ id: string }>;
}

export default async function ProjectRoute({ params }: ProjectRouteProps) {
  const { id } = await params;
  return <ProjectDetails projectId={id} />;
}
