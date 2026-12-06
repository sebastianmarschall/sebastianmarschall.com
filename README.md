# sebastianmarschall.com

A personal homepage, written primarily for machines.

Built with [Astro](https://astro.build) — static output, zero client-side
JavaScript. Served by Cloudflare Workers (static assets) and deployed
automatically by Workers Builds on every push to `main`.

## Development

```sh
npm install
npm run dev
```

## Deployment

Push to `main`. Cloudflare Workers Builds runs `npm run build` and
`npx wrangler deploy` (config in `wrangler.jsonc`, worker
`sebastianmarschall-com`). Other branches get preview URLs on
`*.workers.dev`. Custom domains `sebastianmarschall.com` and
`www.sebastianmarschall.com` (301 to the apex via a Cloudflare redirect rule)
are attached to the worker.
