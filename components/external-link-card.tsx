import { ExternalArrowIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import { borderedCtaClassName } from "@/lib/site";

type ExternalLinkCardProps = {
	text: string;
	href: string;
};

export function ExternalLinkCard({ text, href }: ExternalLinkCardProps) {
	const isMail = href.startsWith("mailto:");

	return (
		<a href={href} target={isMail ? undefined : "_blank"} rel={isMail ? undefined : "noreferrer noopener"} className={cn(borderedCtaClassName, "group flex items-center gap-3 rounded-lg border p-4")}>
			<div className="w-full blend group-hover:text-heading">
				<div className="flex items-center justify-between gap-2">
					<div className="text-heading">{text}</div>
					<ExternalArrowIcon className="shrink-0 overflow-visible stroke-current group-hover:stroke-heading" />
				</div>
			</div>
		</a>
	);
}
