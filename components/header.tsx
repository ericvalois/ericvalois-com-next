"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SpriteIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import { LINKS } from "@/lib/site";

const buttonClasses =
	"size-9 rounded-full p-2 items-center justify-center bg-transparent hover:bg-surface-3 stroke-current hover:stroke-heading border border-border transition-colors duration-300 ease-in-out";

function isActivePath(pathname: string, href: string): boolean {
	if (href === "/") {
		return pathname === "/";
	}

	return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
	const pathname = usePathname();
	const sentinelRef = useRef<HTMLDivElement>(null);
	const [scrolled, setScrolled] = useState(false);
	const [drawerOpen, setDrawerOpen] = useState(false);

	useEffect(() => {
		const sentinel = sentinelRef.current;
		if (!sentinel) {
			return;
		}

		const observer = new IntersectionObserver((entries) => {
			setScrolled(!entries[0]?.isIntersecting);
		});

		observer.observe(sentinel);
		return () => observer.disconnect();
	}, []);

	return (
		<>
			<div ref={sentinelRef} className="main-nav-sentinel" />
			<header
				className={cn(
					"fixed top-0 z-50 h-16 w-full border-b transition-all duration-300 ease-in-out",
					scrolled ? "border-border/80 bg-surface/70 backdrop-blur-sm saturate-200" : "border-transparent bg-transparent",
				)}
				style={{ viewTransitionName: "site-header" }}
			>
				<div className="mx-auto flex h-full w-full max-w-screen-md items-center justify-end px-5 md:justify-between">
					<nav className="hidden items-center justify-center gap-1 text-sm md:flex">
						{LINKS.map((link) => {
							const active = isActivePath(pathname, link.href);
							return (
								<Link
									key={link.href}
									href={link.href}
									transitionTypes={link.href === "/" ? ["nav-back"] : ["nav-forward"]}
									className={cn(
										"flex h-8 items-center justify-center rounded-full px-3 text-current transition-colors duration-300 ease-in-out",
										active ? "bg-heading text-background" : "hover:bg-surface-3 hover:text-heading",
									)}
								>
									{link.text}
								</Link>
							);
						})}
					</nav>
					<div className="flex gap-1">
						<button
							type="button"
							aria-label={drawerOpen ? "Close menu" : "Open menu"}
							aria-expanded={drawerOpen}
							className={cn(buttonClasses, "flex md:hidden")}
							onClick={() => setDrawerOpen((open) => !open)}
						>
							<SpriteIcon name={drawerOpen ? "x" : "menu"} sprite="/ui.svg" className="size-full" />
						</button>
					</div>
				</div>
			</header>
			<div
				id="drawer"
				className={cn("fixed inset-0 z-40 flex flex-col items-center justify-center overflow-hidden bg-surface transition-[height] duration-300 ease-in-out md:hidden", drawerOpen ? "h-full" : "h-0")}
			>
				<nav className="flex flex-col items-center space-y-2">
					{LINKS.map((link) => {
						const active = isActivePath(pathname, link.href);
						return (
							<Link
								key={link.href}
								href={link.href}
								transitionTypes={link.href === "/" ? ["nav-back"] : ["nav-forward"]}
								onClick={() => setDrawerOpen(false)}
								className={cn(
									"flex items-center justify-center rounded-full px-3 py-1 text-current transition-colors duration-300 ease-in-out hover:bg-heading/10 hover:text-heading",
									active && "bg-heading text-background",
								)}
							>
								{link.text}
							</Link>
						);
					})}
				</nav>
			</div>
		</>
	);
}
