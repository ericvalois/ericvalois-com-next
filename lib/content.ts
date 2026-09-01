import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { cacheLife } from "next/cache";
import type { LegalDocument, Project, ProjectMedia } from "@/lib/types";

const contentRoot = path.join(process.cwd(), "content");

function isString(value: unknown): value is string {
	return typeof value === "string";
}

function isStringArray(value: unknown): value is string[] {
	return Array.isArray(value) && value.every((item) => typeof item === "string");
}

function parseDate(value: unknown): Date {
	if (value instanceof Date && !Number.isNaN(value.getTime())) {
		return value;
	}

	if (typeof value === "string" || typeof value === "number") {
		const parsed = new Date(value);
		if (!Number.isNaN(parsed.getTime())) {
			return parsed;
		}
	}

	throw new Error("Invalid date in content frontmatter.");
}

function parseProjectMedia(data: Record<string, unknown>): ProjectMedia | undefined {
	if (!isString(data.mediaSrc) || !isString(data.mediaType)) {
		return undefined;
	}

	if (data.mediaType !== "image" && data.mediaType !== "video") {
		throw new Error(`Unsupported mediaType: ${String(data.mediaType)}`);
	}

	return {
		type: data.mediaType,
		src: data.mediaSrc,
		alt: isString(data.mediaAlt) ? data.mediaAlt : "",
		caption: isString(data.mediaCaption) ? data.mediaCaption : undefined,
		unoptimized: data.mediaUnoptimized === true,
		className: isString(data.mediaClassName) ? data.mediaClassName : undefined,
	};
}

async function readMarkdownFiles(directory: string): Promise<Array<{ slug: string; raw: string }>> {
	const dir = path.join(contentRoot, directory);
	const entries = await fs.readdir(dir, { withFileTypes: true });
	const files = entries.filter((entry) => entry.isFile() && entry.name.endsWith(".md"));

	return Promise.all(
		files.map(async (file) => ({
			slug: file.name.replace(/\.md$/, ""),
			raw: await fs.readFile(path.join(dir, file.name), "utf8"),
		})),
	);
}

export async function getProjects(): Promise<Project[]> {
	"use cache";
	cacheLife("days");

	const files = await readMarkdownFiles("projects");
	const projects = files.map(({ slug, raw }) => {
		const { data, content } = matter(raw);

		if (!isString(data.title) || !isString(data.summary) || !isStringArray(data.tags)) {
			throw new Error(`Invalid project frontmatter for ${slug}`);
		}

		const project: Project = {
			slug,
			title: data.title,
			summary: data.summary,
			date: parseDate(data.date),
			tags: data.tags,
			draft: data.draft === true,
			demoUrl: isString(data.demoUrl) ? data.demoUrl : undefined,
			repoUrl: isString(data.repoUrl) ? data.repoUrl : undefined,
			media: parseProjectMedia(data),
			body: content.trim(),
		};

		return project;
	});

	return projects.filter((project) => !project.draft).sort((a, b) => b.date.getTime() - a.date.getTime());
}

export async function getProject(slug: string): Promise<Project | undefined> {
	const projects = await getProjects();
	return projects.find((project) => project.slug === slug);
}

export async function getLegalDocuments(): Promise<LegalDocument[]> {
	"use cache";
	cacheLife("days");

	const files = await readMarkdownFiles("legal");

	return files
		.map(({ slug, raw }) => {
			const { data, content } = matter(raw);

			if (!isString(data.title)) {
				throw new Error(`Invalid legal frontmatter for ${slug}`);
			}

			const document: LegalDocument = {
				slug,
				title: data.title,
				date: parseDate(data.date),
				body: content.trim(),
			};

			return document;
		})
		.sort((a, b) => a.title.localeCompare(b.title));
}

export async function getLegalDocument(slug: string): Promise<LegalDocument | undefined> {
	const documents = await getLegalDocuments();
	return documents.find((document) => document.slug === slug);
}
