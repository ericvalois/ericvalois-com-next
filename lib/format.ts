export function formatDate(date: Date): string {
	return Intl.DateTimeFormat("en-US", {
		month: "short",
		year: "numeric",
	}).format(date);
}

export function readingTime(text: string): string {
	const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
	const minutes = Math.max(1, Math.round(wordCount / 200 + 1));
	return `${minutes} min read`;
}
