export type PageMeta = {
	title: string;
	description: string;
};

export type Site = PageMeta & {
	author: string;
	url: string;
};

export type NavLink = {
	text: string;
	href: "/" | "/projects" | "/contact";
};

export type Social = {
	name: string;
	icon: "email" | "linkedin" | "github";
	text: string;
	href: string;
};

export const SITE: Site = {
	title: "Hey, I'm Eric",
	description: "I'm a Full-Stack web developer from Montreal. I like describing my job as being the intersection between human and machine.",
	author: "Eric Valois",
	url: "https://ericvalois.com",
};

export const PROJECTS: PageMeta = {
	title: "Projects",
	description: "Recent projects I have worked on.",
};

export const CONTACT: PageMeta = {
	title: "Let's Connect",
	description: "Reach out to me via email or on social media.",
};

export const LINKS: readonly NavLink[] = [
	{ text: "Home", href: "/" },
	{ text: "Projects", href: "/projects" },
	{ text: "Contact", href: "/contact" },
];

export const SOCIALS: readonly Social[] = [
	{
		name: "Email",
		icon: "email",
		text: "info@ericvalois.com",
		href: "mailto:info@ericvalois.com",
	},
	{
		name: "LinkedIn",
		icon: "linkedin",
		text: "ericvalois",
		href: "https://www.linkedin.com/in/ericvalois/?locale=en_US",
	},
	{
		name: "Github",
		icon: "github",
		text: "ericvalois",
		href: "https://github.com/ericvalois",
	},
];

export const borderedCtaClassName = "border-border hover:border-muted hover:bg-surface-3 transition-colors duration-300 ease-in-out";
