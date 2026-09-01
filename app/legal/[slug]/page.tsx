import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ContentReveal } from "@/components/content-reveal";
import { LegalArticle } from "@/components/legal-article";
import { PageTransition } from "@/components/page-transition";
import { ArticleSkeleton } from "@/components/skeletons";
import { getLegalDocument, getLegalDocuments } from "@/lib/content";

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
	const documents = await getLegalDocuments();
	return documents.map((document) => ({ slug: document.slug }));
}

export async function generateMetadata({ params }: PageProps<"/legal/[slug]">): Promise<Metadata> {
	const { slug } = await params;
	const document = await getLegalDocument(slug);

	if (!document) {
		return { title: "Legal" };
	}

	const description = `${document.title} for ericvalois.com.`;

	return {
		title: document.title,
		description,
		alternates: { canonical: `/legal/${document.slug}/` },
		openGraph: {
			title: document.title,
			description,
			url: `/legal/${document.slug}/`,
		},
	};
}

async function LegalPageContent({ params }: Pick<PageProps<"/legal/[slug]">, "params">) {
	const { slug } = await params;
	const document = await getLegalDocument(slug);

	if (!document) {
		notFound();
	}

	return <LegalArticle slug={slug} />;
}

export default function LegalPage({ params }: PageProps<"/legal/[slug]">) {
	return (
		<PageTransition>
			<Suspense fallback={<ArticleSkeleton />}>
				<ContentReveal>
					<LegalPageContent params={params} />
				</ContentReveal>
			</Suspense>
		</PageTransition>
	);
}
