import { Container } from "@/components/container";
import { ProjectsFilter } from "@/components/projects-filter";
import { getProjects } from "@/lib/content";
import { PROJECTS } from "@/lib/site";

export async function ProjectsContent() {
	const projects = await getProjects();
	const tags = [...new Set(projects.flatMap((project) => project.tags))].sort((a, b) => a.localeCompare(b));

	return (
		<>
			<Container as="header">
				<h1 className="page-heading">{PROJECTS.title}</h1>
			</Container>
			<div className="flex-1 py-5">
				<Container>
					<ProjectsFilter projects={projects} tags={tags} />
				</Container>
			</div>
		</>
	);
}
