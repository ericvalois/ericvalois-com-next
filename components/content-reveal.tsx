import { ViewTransition } from "react";

type ContentRevealProps = {
	children: React.ReactNode;
};

export function ContentReveal({ children }: ContentRevealProps) {
	return (
		<ViewTransition enter="slide-up" default="none">
			{children}
		</ViewTransition>
	);
}

export function SkeletonExit({ children }: ContentRevealProps) {
	return (
		<ViewTransition exit="slide-down" default="none">
			{children}
		</ViewTransition>
	);
}
