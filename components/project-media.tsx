import Image from "next/image";
import { cn } from "@/lib/cn";
import type { ProjectMedia as ProjectMediaType } from "@/lib/types";

type ProjectMediaProps = {
	media: ProjectMediaType;
};

export function ProjectMedia({ media }: ProjectMediaProps) {
	if (media.type === "video") {
		return (
			<video className="imgDropShadow mb-4 w-full" loop muted playsInline controls>
				<source src={media.src} type="video/mp4" />
				{media.alt}
			</video>
		);
	}

	return (
		<figure>
			<Image src={media.src} alt={media.alt} width={723} height={452} priority unoptimized={media.unoptimized} className={cn("imgDropShadow h-auto w-full", media.className)} />
			{media.caption ?
				<figcaption className="figcaption">{media.caption}</figcaption>
			:	null}
		</figure>
	);
}
