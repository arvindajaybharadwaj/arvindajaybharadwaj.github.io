# Arvind Ajay Bharadwaj — Portfolio

A standalone Next.js portfolio. It has no OpenAI Sites, Cloudflare, or database runtime dependency.

## Run locally

Requires Node.js 22.13 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Update portfolio content

Each Markdown file in `content/` becomes one portfolio item. Copy an existing file
from the relevant folder, keep its front matter, and use a numbered filename such
as `07-new-project.md` to control its position.

After adding or editing Markdown, run:

```bash
npm run build
```

The build regenerates `app/content.generated.ts` and writes the static website to
`out/`. Commit the Markdown file and the regenerated content file, then push the
commit to trigger your hosting provider's deployment.

## Build and deploy

```bash
npm run build
```

The static site is generated in `out/`. Deploy the repository directly to Vercel, or upload the contents of `out/` to GitHub Pages.
