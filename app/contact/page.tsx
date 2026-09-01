import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactContent } from "@/components/contact-content";
import { ContentReveal } from "@/components/content-reveal";
import { PageTransition } from "@/components/page-transition";
import { ContactSkeleton } from "@/components/skeletons";
import { CONTACT } from "@/lib/site";

export const metadata: Metadata = {
	title: CONTACT.title,
	description: CONTACT.description,
	alternates: { canonical: "/contact/" },
	openGraph: {
		title: CONTACT.title,
		description: CONTACT.description,
		url: "/contact/",
	},
};

export default function ContactPage() {
	return (
		<PageTransition>
			<Suspense fallback={<ContactSkeleton />}>
				<ContentReveal>
					<ContactContent />
				</ContentReveal>
			</Suspense>
		</PageTransition>
	);
}
