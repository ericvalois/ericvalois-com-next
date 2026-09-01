import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ContentReveal } from "@/components/content-reveal";
import { PageTransition } from "@/components/page-transition";
import { ProjectArticle } from "@/components/project-article";
import { ArticleSkeleton } from "@/components/skeletons";
import { getProject, getProjects } from "@/lib/content";
import { SITE } from "@/lib/site";

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
	const projects = await getProjects();
	return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
	const { slug } = await params;
	const project = await getProject(slug);

	if (!project) {
		return { title: "Project not found" };
	}

	return {
		title: project.title,
		description: project.summary,
		alternates: { canonical: `/projects/${project.slug}/` },
		openGraph: {
			type: "article",
			title: project.title,
			description: project.summary,
			url: `/projects/${project.slug}/`,
			publishedTime: project.date.toISOString(),
			authors: [SITE.author],
			tags: project.tags,
		},
	};
}

async function ProjectPageContent({ params }: Pick<PageProps<"/projects/[slug]">, "params">) {
	const { slug } = await params;
	const project = await getProject(slug);

	if (!project) {
		notFound();
	}

	return <ProjectArticle slug={slug} />;
}

export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
	return (
		<PageTransition>
			<Suspense fallback={<ArticleSkeleton />}>
				<ContentReveal>
					<ProjectPageContent params={params} />
				</ContentReveal>
			</Suspense>
		</PageTransition>
	);
}
