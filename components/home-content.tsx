import Link from "next/link";
import { ArrowCard } from "@/components/arrow-card";
import { SkillPill } from "@/components/skill-pill";
import { getProjects } from "@/lib/content";
import { skillGroups } from "@/lib/skills";

export async function HomeContent() {
	const projects = (await getProjects()).slice(0, 3);

	return (
		<div className="mx-auto max-w-screen-md space-y-24 p-5 pb-16">
			<section>
				<h1 className="page-heading pb-5 text-2xl">Hey, I&apos;m Eric</h1>
				<article className="last-child-mb-0 pb-0">
					<p>
						I&apos;m a well-rounded <strong>web developer</strong> specialized in <strong>Front-end development</strong>. I&apos;m also a <strong>web performance</strong> evangelist and{" "}
						<strong>analytics</strong> enthusiast. I have over 15 years of experience in the industry, working with various technologies and frameworks.
					</p>
					<p>
						My main area of expertise is crafting high-quality <strong>front-end experiences</strong>. I&apos;m highly autonomous, taking ownership of projects and bringing them from start to finish.
						I can break down complex development projects into easily digestible parts and respect timelines.
					</p>
				</article>
				<div className="last-child-mb-0 mt-8 pb-0">
					<h3 className="mb-5 font-semibold text-heading">Hard Skills</h3>
					<div className="grid flex-col gap-4 text-sm leading-tight sm:grid-cols-2 sm:gap-x-8">
						<div className="col-span-2">
							<p className="mt-0 mb-1 text-heading">Front-end</p>
							<ul className="mt-2 flex flex-wrap gap-1">
								{skillGroups.frontend.map((skill) => (
									<SkillPill key={skill} text={skill} />
								))}
							</ul>
						</div>
						<div>
							<p className="mt-0 mb-1 text-heading">Marketing</p>
							<ul className="mt-2 flex flex-wrap gap-1">
								{skillGroups.marketing.map((skill) => (
									<SkillPill key={skill} text={skill} />
								))}
							</ul>
						</div>
						<div>
							<p className="mt-0 mb-1 text-heading">Back-end</p>
							<ul className="mt-2 flex flex-wrap gap-1">
								{skillGroups.backend.map((skill) => (
									<SkillPill key={skill} text={skill} />
								))}
							</ul>
						</div>
					</div>
					<h3 className="mt-8 mb-5 font-semibold text-heading">Soft Skills</h3>
					<div className="text-sm leading-tight">
						<ul className="mt-2 flex w-full flex-wrap gap-1">
							{skillGroups.soft.map((skill) => (
								<SkillPill key={skill} text={skill} />
							))}
						</ul>
					</div>
					<h3 className="mt-8 mb-5 font-semibold text-heading">Other Skills</h3>
					<div className="grid gap-4 text-sm leading-tight sm:gap-x-8">
						<ul className="mt-2 flex flex-wrap gap-1">
							{skillGroups.other.map((skill) => (
								<SkillPill key={skill} text={skill} />
							))}
						</ul>
					</div>
				</div>
			</section>
			<section>
				<div className="space-y-4">
					<div className="flex justify-between">
						<p className="font-semibold text-heading">Latest projects</p>
						<Link
							href="/projects"
							transitionTypes={["nav-forward"]}
							className="group col-span-3 flex w-fit items-center gap-1 text-heading underline decoration-heading/50 decoration-[.5px] underline-offset-2 blend hover:decoration-heading"
						>
							<span className="text-heading/75 blend group-hover:text-heading">All projects</span>
						</Link>
					</div>
					<ul className="space-y-4">
						{projects.map((project) => (
							<li key={project.slug}>
								<ArrowCard project={project} />
							</li>
						))}
					</ul>
				</div>
			</section>
		</div>
	);
}
