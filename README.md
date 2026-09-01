# ericvalois.com

Personal site for [Eric Valois](https://ericvalois.com), migrated from Astro to Next.js.

## Stack

- Next.js 16 App Router with Cache Components and Partial Prefetching
- React 19 View Transitions for route and skeleton-to-content animation
- Tailwind CSS 4, Tokyo Night Storm (dark mode only)
- Markdown project and legal content via `next-mdx-remote`

Search and the meteor animation from the Astro site were intentionally not migrated.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Automatic Partial Prefetching is production-only, so use a production build to demo instant navigation:

```bash
npm run build
npm start
```

## Scripts

| Command         | Purpose                    |
| --------------- | -------------------------- |
| `npm run dev`   | Development server         |
| `npm run build` | Production build           |
| `npm start`     | Serve the production build |
| `npm run lint`  | ESLint                     |

## Content

Project and legal Markdown lives in `content/`. Images, GIFs, and videos for projects live in `public/projects/{slug}/`.

## Routes

- `/` home
- `/projects` project index
- `/projects/[slug]` project article
- `/contact` contact links
- `/legal/terms` and `/legal/privacy`
- `/rss.xml`, `/sitemap.xml`, `/robots.txt`
