export function Sky() {
	return (
		<div className="sky pointer-events-none absolute inset-0" style={{ viewTransitionName: "site-sky" }} aria-hidden="true">
			<div className="stars stars-sm" />
			<div className="stars stars-md" />
			<div className="stars stars-lg" />
		</div>
	);
}
