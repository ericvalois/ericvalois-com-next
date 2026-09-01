"use client";

import { useMemo, useState } from "react";
import { ArrowCard } from "@/components/arrow-card";
import { SpriteIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import type { Project } from "@/lib/types";

type ProjectsFilterProps = {
	projects: Project[];
	tags: string[];
};

export function ProjectsFilter({ projects, tags }: ProjectsFilterProps) {
	const [filter, setFilter] = useState<Set<string>>(new Set());

	const visibleProjects = useMemo(() => {
		if (filter.size === 0) {
			return projects;
		}

		return projects.filter((project) => Array.from(filter).every((value) => project.tags.some((tag) => tag.toLowerCase() === value.toLowerCase())));
	}, [filter, projects]);

	function toggleTag(tag: string) {
		setFilter((previous) => new Set(previous.has(tag) ? [...previous].filter((item) => item !== tag) : [...previous, tag]));
	}

	return (
		<div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
			<div className="col-span-3 sm:col-span-1">
				<div className="sticky top-24">
					<div className="mb-2 text-sm font-semibold text-heading uppercase">Filter</div>
					<ul className="flex flex-wrap gap-1.5 sm:flex-col">
						{tags.map((tag) => {
							const selected = filter.has(tag);
							return (
								<li key={tag}>
									<button
										type="button"
										onClick={() => toggleTag(tag)}
										className={cn(
											"flex w-full items-center justify-start gap-2 rounded px-2 py-1 text-left",
											"bg-surface hover:bg-surface-3 transition-colors duration-300 ease-in-out",
											selected && "text-heading",
										)}
									>
										<SpriteIcon
											name={selected ? "square-check" : "square"}
											sprite="/ui.svg"
											className={cn("size-5 fill-muted transition-colors duration-300 ease-in-out", selected && "fill-heading")}
										/>
										{tag}
									</button>
								</li>
							);
						})}
					</ul>
				</div>
			</div>
			<div className="col-span-3 sm:col-span-2">
				<div className="flex flex-col">
					<div className="mb-2 text-sm uppercase">
						SHOWING {visibleProjects.length} OF {projects.length} PROJECTS
					</div>
					<ul className="flex flex-col gap-3">
						{visibleProjects.map((project) => (
							<li key={project.slug}>
								<ArrowCard project={project} />
							</li>
						))}
					</ul>
				</div>
			</div>
		</div>
	);
}
