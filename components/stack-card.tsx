import { SpriteIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import { borderedCtaClassName } from "@/lib/site";
import type { StackItem } from "@/lib/types";

export function StackCard({ text, icon, href }: StackItem) {
	return (
		<a href={href} target="_blank" rel="noreferrer noopener" className={cn(borderedCtaClassName, "group flex items-center gap-2 rounded border px-3 py-2 blend")}>
			<SpriteIcon name={icon} sprite="/stack.svg" className="size-5" />
			<span className="text-sm capitalize text-muted blend group-hover:text-heading">{text}</span>
		</a>
	);
}
