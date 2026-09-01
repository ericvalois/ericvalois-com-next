import { cn } from "@/lib/cn";

const sizeClassName = {
	sm: "max-w-screen-sm",
	md: "max-w-screen-md",
	lg: "max-w-screen-lg",
} as const;

type ContainerProps = {
	size?: keyof typeof sizeClassName;
	as?: "div" | "header" | "footer" | "section";
	className?: string;
	children: React.ReactNode;
};

export function Container({ size = "md", as = "div", className, children }: ContainerProps) {
	const Tag = as;

	return <Tag className={cn("mx-auto w-full px-5", sizeClassName[size], className)}>{children}</Tag>;
}
