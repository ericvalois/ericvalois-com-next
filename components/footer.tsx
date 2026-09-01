import Link from "next/link";
import { BackToTop } from "@/components/back-to-top";
import { Container } from "@/components/container";
import { SpriteIcon } from "@/components/icons";
import { TechStack } from "@/components/tech-stack";
import { SITE, SOCIALS } from "@/lib/site";

export function Footer() {
	return (
		<footer className="relative bg-background" style={{ viewTransitionName: "site-footer" }}>
			<section className="py-5">
				<Container>
					<BackToTop />
				</Container>
			</section>
			<section className="overflow-hidden whitespace-nowrap border-t border-border py-8">
				<Container>
					<TechStack />
				</Container>
			</section>
			<section className="overflow-hidden whitespace-nowrap border-t border-border py-8 text-sm">
				<Container>
					<div className="grid h-full grid-cols-1 gap-3 sm:grid-cols-2">
						<div className="order-2 flex flex-col items-center justify-center sm:order-1 sm:items-start">
							<div>
								<Link href="/legal/terms" className="text-current transition-colors duration-300 ease-in-out hover:text-heading">
									Terms
								</Link>{" "}
								|{" "}
								<Link href="/legal/privacy" className="text-current transition-colors duration-300 ease-in-out hover:text-heading">
									Privacy
								</Link>
							</div>
							<div className="mt-2 text-sm">&copy; 2026 | All rights reserved</div>
						</div>
						<div className="order-1 flex justify-center sm:order-2 sm:justify-end">
							<div className="flex flex-wrap items-center justify-center gap-1">
								{SOCIALS.map((social) => (
									<a
										key={social.name}
										href={social.href}
										target={social.href.startsWith("mailto:") ? undefined : "_blank"}
										rel={social.href.startsWith("mailto:") ? undefined : "noreferrer noopener"}
										aria-label={`${SITE.title} on ${social.name}`}
										className="group size-8 items-center justify-center rounded-full p-2 blend hover:bg-surface-2"
									>
										<SpriteIcon name={social.icon} sprite="/social.svg" className="size-full fill-current blend group-hover:fill-heading" />
									</a>
								))}
							</div>
						</div>
					</div>
				</Container>
			</section>
		</footer>
	);
}
