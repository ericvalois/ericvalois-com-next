import type { Metadata } from "next";
import { PageTransition } from "@/components/page-transition";

export const metadata: Metadata = {
	title: "404 - Page Not Found",
	description: "The page you requested could not be found.",
	robots: { index: false, follow: false },
};

export default function NotFound() {
	return (
		<PageTransition>
			<div className="mx-auto max-w-screen-md space-y-24 p-5 pb-16">
				<section>
					<h1 className="page-heading pb-5 text-2xl">Page Not Found</h1>
					<p>The page you requested does not exist.</p>
				</section>
			</div>
		</PageTransition>
	);
}
