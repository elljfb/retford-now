# Retford Now

An independent, static guide to Retford, Nottinghamshire, built with Astro and deployed to GitHub Pages.

## Local development

```sh
npm install
npm run dev
```

Build the static site to `dist/` with `npm run build`, then preview it with `npm run preview`.

## Content

The six section hubs and original guides are defined in `src/data/site.ts`; the rest of the sitemap guides are in `src/data/additional-guides.ts`. Extra, topic-specific detail for cornerstone and practical guides is in `src/data/guide-enrichment.ts`. Each guide is rendered as a static page by `src/pages/[...slug].astro`. Keep time-sensitive details linked to the responsible organisation and verify them before publishing.

Photographs are stored in `public/images` and catalogued in `src/data/photos.ts`. Images are selected by page topic to show a wider range of Retford places rather than repeating one generic photo. Each has a visible creator, source and licence credit; these Geograph photos are used unmodified under CC BY-SA 2.0.

The contact page currently uses `hello@retford.info` as its proposed address. Configure and monitor that mailbox, or replace it with a working contact method, before publishing.

## GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and deploys on pushes to `main`. In the repository's **Settings → Pages**, select **GitHub Actions** as the build and deployment source. The site is configured for the custom domain `retford.info`; point that domain's DNS at GitHub Pages before publishing it there.
