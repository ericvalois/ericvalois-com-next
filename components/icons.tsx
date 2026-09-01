type IconProps = {
	name: string;
	sprite: "/ui.svg" | "/social.svg" | "/stack.svg";
	className?: string;
};

export function SpriteIcon({ name, sprite, className }: IconProps) {
	return (
		<svg className={className} aria-hidden="true">
			<use href={`${sprite}#${name}`} />
		</svg>
	);
}

export function ArrowRightIcon({ className }: { className?: string }) {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			width="20"
			height="20"
			viewBox="0 0 24 24"
			fill="none"
			strokeWidth="2.5"
			strokeLinecap="round"
			strokeLinejoin="round"
			className={className}
			aria-hidden="true"
		>
			<line x1="5" y1="12" x2="19" y2="12" className="translate-x-4 scale-x-0 transition-all duration-300 ease-in-out group-hover:translate-x-1 group-hover:scale-x-100" />
			<polyline points="12 5 19 12 12 19" className="translate-x-0 transition-all duration-300 ease-in-out group-hover:translate-x-1" />
		</svg>
	);
}

export function ArrowLeftIcon({ className }: { className?: string }) {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			width="20"
			height="20"
			viewBox="0 0 24 24"
			fill="none"
			strokeWidth="2.5"
			strokeLinecap="round"
			strokeLinejoin="round"
			className={className}
			aria-hidden="true"
		>
			<line x1="19" y1="12" x2="5" y2="12" className="translate-x-3 scale-x-0 transition-all duration-300 ease-in-out group-hover:translate-x-0 group-hover:scale-x-100" />
			<polyline points="12 19 5 12 12 5" className="translate-x-1 transition-all duration-300 ease-in-out group-hover:translate-x-0" />
		</svg>
	);
}

export function ExternalArrowIcon({ className }: { className?: string }) {
	return (
		<svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 24 24" className={className} aria-hidden="true">
			<g strokeLinecap="round" fill="currentColor" strokeLinejoin="round">
				<line
					x1="11"
					y1="13"
					x2="22"
					y2="2"
					fill="none"
					stroke="currentColor"
					strokeWidth="2"
					className="translate-x-0 transition-all duration-300 ease-in-out group-hover:translate-x-1 group-hover:-translate-y-1"
				/>
				<polyline
					points="14 2 22 2 22 10"
					fill="none"
					stroke="currentColor"
					strokeWidth="2"
					className="translate-x-0 transition-all duration-300 ease-in-out group-hover:translate-x-1 group-hover:-translate-y-1"
				/>
				<path d="M9,4H4A2,2,0,0,0,2,6V20a2,2,0,0,0,2,2H18a2,2,0,0,0,2-2V15" fill="none" stroke="currentColor" strokeWidth="2" />
			</g>
		</svg>
	);
}
