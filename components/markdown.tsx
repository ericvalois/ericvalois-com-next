import { MDXRemote } from "next-mdx-remote/rsc";
import type { MDXComponents } from "mdx/types";

const components: MDXComponents = {
	a: ({ href, children, ...props }) => {
		const isExternal = typeof href === "string" && /^https?:\/\//.test(href);

		return (
			<a href={href} {...props} {...(isExternal ? { target: "_blank", rel: "noreferrer noopener" } : {})}>
				{children}
			</a>
		);
	},
};

type MarkdownProps = {
	source: string;
};

export function Markdown({ source }: MarkdownProps) {
	return <MDXRemote source={source} components={components} />;
}
