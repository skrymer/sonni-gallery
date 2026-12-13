# Sonni Gallery

A small online gallery of photographs, one themed exhibition at a time. Live at https://skrymer.github.io/sonni-gallery/

Built with [Astro](https://astro.build) and deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Adding an exhibition

1. Copy `templates/exhibition.md` to `src/content/exhibitions/<slug>/index.md`.
2. Add up to 10 photos to the same folder and list them under `photos`, in hanging order. The first one is hung large as the centrepiece.
3. Write a short `caption`, and give each photo `alt` text (and an optional placard `title`).
4. Set `draft: false` (or remove it) to publish.
5. Strip location metadata from photos before committing. The repo is public.

## Local development

```sh
npm install
npm run dev      # http://localhost:4321/sonni-gallery/
npm run build
```
