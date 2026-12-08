# Retford Now

An independent, static guide to Retford, Nottinghamshire, at [retfordnow.com](https://retfordnow.com). Built with Astro and deployed to GitHub Pages.

## Local development

```sh
npm install
npm run dev
```

Build the static site to `dist/` with `npm run build`, then preview it with `npm run preview`.

## Content

- `src/data/site.ts`: site constants (name, URL, contact email), the six section hubs, the `Guide` types and helper functions.
- `src/data/guides/*.ts`: the guides, one file per section (`explore`, `living`, `visit`, `town-guide`, `history`, `information`). Each guide has a hero photo, sections (paragraphs, lists, place cards, tips and inline photos), optional FAQs, a list of sources and an `updated` date that is shown as "Last checked".
- `src/data/pages.ts`: About, Contact, editorial, privacy, cookie, advertising, terms, disclaimer and photo-credit pages.
- `src/data/photos.ts`: the photo catalogue. Images live in `public/images`.
- `src/pages/[...slug].astro`: renders section hubs, guides and supporting pages.

When you re-check a guide, update its `updated` date. Business listings in the town guide were checked against the Food Standards Agency register (`api.ratings.food.gov.uk`) and CAMRA.

Merged or retired URLs are redirected in `astro.config.mjs`. Add a redirect there if you rename or remove a guide.

## Photographs

All photographs come from [Geograph Britain and Ireland](https://www.geograph.org.uk/) and are used unmodified under CC BY-SA 2.0. Every image is credited where it appears and listed on `/photo-credits/`. When you add a photo, record its Geograph ID, photographer, profile ID and year in `photos.ts`.

## Contact email

The contact address is `hello@retfordnow.com` (set in `src/data/site.ts`). Make sure the mailbox exists and is monitored.

## GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and deploys on pushes to `main`. The custom domain `retfordnow.com` is set in `public/CNAME`.
