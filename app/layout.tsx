import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Sky } from "@/components/sky";
import { SITE } from "@/lib/site";
import "./globals.css";

const inter = Inter({
	variable: "--font-inter",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	metadataBase: new URL(SITE.url),
	title: {
		default: SITE.title,
		template: `%s | ${SITE.title}`,
	},
	description: SITE.description,
	applicationName: SITE.title,
	authors: [{ name: SITE.author, url: SITE.url }],
	creator: SITE.author,
	publisher: SITE.author,
	keywords: ["Eric Valois", "frontend developer", "web performance", "Montreal", "React", "Next.js"],
	alternates: {
		canonical: "/",
		types: {
			"application/rss+xml": "/rss.xml",
		},
	},
	openGraph: {
		type: "website",
		locale: "en_CA",
		url: SITE.url,
		siteName: SITE.title,
		title: SITE.title,
		description: SITE.description,
	},
	twitter: {
		card: "summary_large_image",
		title: SITE.title,
		description: SITE.description,
	},
	robots: {
		index: true,
		follow: true,
	},
	icons: {
		icon: "/favicon.svg",
	},
};

export const viewport: Viewport = {
	themeColor: "#24283b",
	colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html lang="en" className={`${inter.variable} ${geistMono.variable} dark h-full antialiased`}>
			<body className="flex min-h-full flex-col bg-background font-sans text-foreground">
				<Header />
				<Sky />
				<main className="relative pt-16 sm:pt-36">{children}</main>
				<Footer />
			</body>
		</html>
	);
}
