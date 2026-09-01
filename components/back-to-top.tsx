"use client";

import { ArrowLeftIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import { borderedCtaClassName } from "@/lib/site";

export function BackToTop() {
	return (
		<div className="flex items-center justify-center sm:justify-end">
			<button
				type="button"
				aria-label="Back to top of page"
				className={cn(borderedCtaClassName, "group flex w-fit items-center gap-1.5 rounded border p-1.5 text-sm")}
				onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
			>
				<ArrowLeftIcon className="rotate-90 stroke-current group-hover:stroke-heading" />
				<span className="w-full transition-colors duration-300 ease-in-out group-hover:text-heading">Back to top</span>
			</button>
		</div>
	);
}
