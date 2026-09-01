type SkillPillProps = {
	text: string;
};

export function SkillPill({ text }: SkillPillProps) {
	return <li className="rounded border border-border bg-surface-2 px-1 py-0.5 text-xs text-balance text-foreground/80 uppercase">{text}</li>;
}
