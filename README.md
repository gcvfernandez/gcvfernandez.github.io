# gcvfernandez.github.io

Source for **[gcvfernandez.github.io](https://gcvfernandez.github.io)**, the portfolio of Gian Fernandez: software engineer in payments integrations and founder of Codexo Digital.

## Stack

- [Astro](https://astro.build), static output, plain CSS
- Deployed to GitHub Pages by GitHub Actions ([`deploy.yml`](.github/workflows/deploy.yml)) on every push to `main`
- Node 24 (see `.nvmrc`)

## Run it locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Where things live

- `src/site.ts`: all the copy and project data
- `src/pages/index.astro`: the home page
- `src/components/PixelDesk.astro`: the pixel desk scene in the hero
- `src/components/Mark.astro`: the pixel-sprite logo
- `src/content/posts/`: writing, in Markdown
- `public/assets/`: images
