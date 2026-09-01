import type { MetadataRoute } from "next";
import { getLegalDocuments, getProjects } from "@/lib/content";
import { SITE } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const [projects, legalDocuments] = await Promise.all([getProjects(), getLegalDocuments()]);

	const staticRoutes: MetadataRoute.Sitemap = [
		{
			url: SITE.url,
			changeFrequency: "monthly",
			priority: 1,
		},
		{
			url: `${SITE.url}/projects/`,
			changeFrequency: "monthly",
			priority: 0.8,
		},
		{
			url: `${SITE.url}/contact/`,
			changeFrequency: "yearly",
			priority: 0.5,
		},
	];

	const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
		url: `${SITE.url}/projects/${project.slug}/`,
		lastModified: project.date,
		changeFrequency: "yearly",
		priority: 0.7,
	}));

	const legalRoutes: MetadataRoute.Sitemap = legalDocuments.map((document) => ({
		url: `${SITE.url}/legal/${document.slug}/`,
		lastModified: document.date,
		changeFrequency: "yearly",
		priority: 0.3,
	}));

	return [...staticRoutes, ...projectRoutes, ...legalRoutes];
}
