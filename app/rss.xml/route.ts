import { getProjects } from "@/lib/content";
import { SITE } from "@/lib/site";

export async function GET() {
	const projects = await getProjects();
	const items = projects
		.map(
			(project) => `    <item>
      <title><![CDATA[${project.title}]]></title>
      <link>${SITE.url}/projects/${project.slug}/</link>
      <guid>${SITE.url}/projects/${project.slug}/</guid>
      <pubDate>${project.date.toUTCString()}</pubDate>
      <description><![CDATA[${project.summary}]]></description>
    </item>`,
		)
		.join("\n");

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title><![CDATA[${SITE.title}]]></title>
    <description><![CDATA[${SITE.description}]]></description>
    <link>${SITE.url}</link>
    <language>en-ca</language>
${items}
  </channel>
</rss>
`;

	return new Response(xml, {
		headers: {
			"Content-Type": "application/xml; charset=utf-8",
			"Cache-Control": "s-maxage=3600, stale-while-revalidate",
		},
	});
}
