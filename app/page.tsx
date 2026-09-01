import type { Metadata } from "next";
import { Suspense } from "react";
import { ContentReveal } from "@/components/content-reveal";
import { HomeContent } from "@/components/home-content";
import { PageTransition } from "@/components/page-transition";
import { HomeSkeleton } from "@/components/skeletons";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
	title: { absolute: SITE.title },
	description: SITE.description,
	alternates: { canonical: "/" },
	openGraph: {
		title: SITE.title,
		description: SITE.description,
		url: "/",
	},
};

export default function HomePage() {
	return (
		<PageTransition>
			<Suspense fallback={<HomeSkeleton />}>
				<ContentReveal>
					<HomeContent />
				</ContentReveal>
			</Suspense>
		</PageTransition>
	);
}
