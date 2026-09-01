export type ProjectMedia = {
	type: "image" | "video";
	src: string;
	alt: string;
	caption?: string;
	unoptimized?: boolean;
	className?: string;
};

export type Project = {
	slug: string;
	title: string;
	summary: string;
	date: Date;
	tags: string[];
	draft: boolean;
	demoUrl?: string;
	repoUrl?: string;
	media?: ProjectMedia;
	body: string;
};

export type LegalDocument = {
	slug: string;
	title: string;
	date: Date;
	body: string;
};

export type StackItem = {
	text: string;
	href: string;
	icon: "nextjs" | "javascript" | "typescript" | "tailwind";
};
