import type { Metadata } from "next";
import { Suspense } from "react";
import { ContentReveal } from "@/components/content-reveal";
import { PageTransition } from "@/components/page-transition";
import { ProjectsContent } from "@/components/projects-content";
import { ProjectsSkeleton } from "@/components/skeletons";
import { PROJECTS } from "@/lib/site";

export const metadata: Metadata = {
	title: PROJECTS.title,
	description: PROJECTS.description,
	alternates: { canonical: "/projects/" },
	openGraph: {
		title: PROJECTS.title,
		description: PROJECTS.description,
		url: "/projects/",
	},
};

export default function ProjectsPage() {
	return (
		<PageTransition>
			<Suspense fallback={<ProjectsSkeleton />}>
				<ContentReveal>
					<ProjectsContent />
				</ContentReveal>
			</Suspense>
		</PageTransition>
	);
}
