import Link from "next/link";
import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import { ArrowLeftIcon, ArrowRightIcon, SpriteIcon } from "@/components/icons";
import { Markdown } from "@/components/markdown";
import { ProjectMedia } from "@/components/project-media";
import { SkillPill } from "@/components/skill-pill";
import { Container } from "@/components/container";
import { getProject, getProjects } from "@/lib/content";
import { formatDate, readingTime } from "@/lib/format";
import { cn } from "@/lib/cn";
import { borderedCtaClassName } from "@/lib/site";

type ProjectArticleProps = {
	slug: string;
};

export async function ProjectArticle({ slug }: ProjectArticleProps) {
	const [project, projects] = await Promise.all([getProject(slug), getProjects()]);

	if (!project) {
		notFound();
	}

	const index = projects.findIndex((item) => item.slug === project.slug);
	const previous = projects[(index - 1 + projects.length) % projects.length];
	const next = projects[(index + 1) % projects.length];

	return (
		<>
			<Container as="header">
				<Link href="/projects" transitionTypes={["nav-back"]} className={cn(borderedCtaClassName, "group flex w-fit items-center gap-1.5 rounded border p-1.5 text-sm")}>
					<ArrowLeftIcon className="stroke-current group-hover:stroke-heading" />
					<span className="w-full transition-colors duration-300 ease-in-out group-hover:text-heading">Back to projects</span>
				</Link>
				<div className="mt-12 flex flex-wrap gap-3 text-sm uppercase opacity-75">
					<div className="flex items-center gap-2">
						<SpriteIcon name="calendar" sprite="/ui.svg" className="size-5 stroke-current" />
						{formatDate(project.date)}
					</div>
					<div className="flex items-center gap-2">
						<SpriteIcon name="book-open" sprite="/ui.svg" className="size-5 stroke-current" />
						{readingTime(project.body)}
					</div>
				</div>
				<ViewTransition name={`project-title-${project.slug}`} share="text-morph" default="none">
					<h1 className="mt-2 text-3xl font-semibold text-balance text-heading">{project.title}</h1>
				</ViewTransition>
				<div className="mt-1">{project.summary}</div>
				<ul className="mt-2 flex flex-wrap gap-1">
					{project.tags.map((tag) => (
						<SkillPill key={tag} text={tag} />
					))}
				</ul>
				{(project.demoUrl || project.repoUrl) && (
					<div className="mt-4 flex flex-wrap gap-2">
						{project.demoUrl ?
							<a href={project.demoUrl} target="_blank" rel="noreferrer noopener" className={cn(borderedCtaClassName, "group flex items-center gap-2 truncate rounded border px-3 py-1.5")}>
								<SpriteIcon name="globe" sprite="/ui.svg" className="size-3 fill-current blend group-hover:fill-heading" />
								<span className="text-sm text-current blend group-hover:text-heading">See Live</span>
							</a>
						:	null}
						{project.repoUrl ?
							<a href={project.repoUrl} target="_blank" rel="noreferrer noopener" className={cn(borderedCtaClassName, "group flex items-center gap-2 truncate rounded border px-3 py-1.5")}>
								<SpriteIcon name="link" sprite="/ui.svg" className="size-3 fill-current blend group-hover:fill-heading" />
								<span className="text-sm text-current blend group-hover:text-heading">See Repository</span>
							</a>
						:	null}
					</div>
				)}
			</Container>
			<div className="flex-1 py-5">
				<Container>
					<article>
						{project.media ?
							<ProjectMedia media={project.media} />
						:	null}
						<Markdown source={project.body} />
					</article>
					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
						<Link href={`/projects/${previous.slug}`} transitionTypes={["nav-back"]} className={cn(borderedCtaClassName, "group flex items-center gap-3 rounded-lg border p-4 blend")}>
							<div className="order-2 h-full w-full blend group-hover:text-heading">
								<div className="text-sm uppercase">Prev</div>
								<div className="mt-3 font-semibold text-heading">{previous.title}</div>
							</div>
							<ArrowRightIcon className="order-1 rotate-180 stroke-current group-hover:stroke-heading" />
						</Link>
						<Link href={`/projects/${next.slug}`} transitionTypes={["nav-forward"]} className={cn(borderedCtaClassName, "group flex items-center gap-3 rounded-lg border p-4 blend")}>
							<div className="h-full w-full text-right blend group-hover:text-heading">
								<div className="text-sm uppercase">Next</div>
								<div className="mt-3 font-semibold text-heading">{next.title}</div>
							</div>
							<ArrowRightIcon className="stroke-current group-hover:stroke-heading" />
						</Link>
					</div>
				</Container>
			</div>
		</>
	);
}
