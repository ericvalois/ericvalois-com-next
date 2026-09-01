import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { Markdown } from "@/components/markdown";
import { getLegalDocument } from "@/lib/content";
import { formatDate } from "@/lib/format";

type LegalArticleProps = {
	slug: string;
};

export async function LegalArticle({ slug }: LegalArticleProps) {
	const document = await getLegalDocument(slug);

	if (!document) {
		notFound();
	}

	return (
		<>
			<Container as="header">
				<h1 className="page-heading">{document.title}</h1>
				<p className="text-sm font-normal text-balance opacity-75">Last updated: {formatDate(document.date)}</p>
			</Container>
			<div className="flex-1 py-5">
				<Container>
					<article>
						<Markdown source={document.body} />
					</article>
				</Container>
			</div>
		</>
	);
}
