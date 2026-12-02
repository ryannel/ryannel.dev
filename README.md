# ryannel.dev

Personal site for Ryan Nel — projects, write-ups of how they were made, and a short about page. Live at **[ryannel.dev](https://ryannel.dev)**.

Built with static **Astro** and Markdown/MDX: no backend, no database, no CMS, and no JS bundle (just two small inline scripts for the System/Light/Dark theme toggle). Hosted on GitHub Pages.

## Project Structure

```text
src/
  content/projects/    one .mdx file per project (/projects/<slug>/)
  content/notes/       one .mdx file per note (/notes/<slug>/)
  content.config.ts    frontmatter schemas
  consts.ts            name, links, taglines, homepage project count
  pages/               home, /projects, /notes, /about, /rss.xml, 404
  components/          head, header, footer, project list, callout, figure, theme toggle
  layouts/Base.astro   page shell
  styles/global.css    design system and light-dark() tokens
public/                CNAME, robots.txt, favicon, og.png, grain.png, fonts/, lantern-sea/
scripts/               build assertions, visibility tests, og/grain generators
```

## Local Development

Requires **Node 24** (see `.nvmrc`).

```bash
npm install
npm run dev
```

Open **http://localhost:4321**. Drafts and samples are visible in dev and excluded from production builds.

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Static build into `dist/` |
| `npm run preview` | Serve `dist/` as deployed |
| `npm run check` | Type-check and validate frontmatter schemas |
| `npm run verify` | Run build assertions on `dist/` |
| `npm test` | Verify draft/sample publication guards |
| `npm run test:editor` | Unit tests for the in-browser editor |

Run the full local check before layout or build changes:

```bash
npm run check && npm run build && npm run verify && npm test
```

## Documentation

For the full authoring manual, validation rules, deployment setup, font metric tuning, dark-mode grain texture, `light-dark()` theme toggle, and Lantern Sea explorer sync workflow, see **[docs/GUIDE.md](docs/GUIDE.md)**.
