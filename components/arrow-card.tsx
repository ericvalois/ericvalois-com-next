import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowRightIcon } from "@/components/icons";
import { SkillPill } from "@/components/skill-pill";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/cn";
import { borderedCtaClassName } from "@/lib/site";
import type { Project } from "@/lib/types";

type ArrowCardProps = {
	project: Project;
};

export function ArrowCard({ project }: ArrowCardProps) {
	return (
		<Link href={`/projects/${project.slug}`} transitionTypes={["nav-forward"]} className={cn(borderedCtaClassName, "group flex items-center gap-3 rounded-lg border p-4")}>
			<div className="w-full blend group-hover:text-heading">
				<div className="flex flex-wrap items-center gap-2">
					<div className="text-sm uppercase">{formatDate(project.date)}</div>
				</div>
				<ViewTransition name={`project-title-${project.slug}`} share="text-morph" default="none">
					<div className="mt-3 font-semibold text-balance text-heading">{project.title}</div>
				</ViewTransition>
				<div className="line-clamp-2 text-sm text-balance">{project.summary}</div>
				<ul className="mt-2 flex flex-wrap gap-1">
					{project.tags.map((tag) => (
						<SkillPill key={tag} text={tag} />
					))}
				</ul>
			</div>
			<ArrowRightIcon className="shrink-0 stroke-current group-hover:stroke-heading" />
		</Link>
	);
}
