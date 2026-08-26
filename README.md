# sebastianmarschall.com

A personal homepage, written primarily for machines.

Built with [Astro](https://astro.build) — static output, zero client-side
JavaScript. Deployed to GitHub Pages via GitHub Actions on every push to
`main`.

## Development

```sh
npm install
npm run dev
```

## Deployment

Push to `main`. The workflow in `.github/workflows/deploy.yml` builds the
site and publishes it to GitHub Pages.
