# syumai Apps

[syumai.app](https://syumai.app/) is a static directory of syumai's apps.
Hono JSX renders the page at build time. No client-side JavaScript is required.

## Development

- Run `npm ci`, then `npm run dev` and open http://localhost:8787/.
- Add an entry to `src/apps.ts` and put its thumbnail in `public/`.
  The development server rebuilds on changes to `src/` or `public/`. Refresh to see edits.
- Edit the layout and card component in `src/index.tsx` and styles in `public/style.css`.

## Deployment

- `npm run build` generates `dist/index.html` with `hono ssg` and copies static assets.
- `npm run deploy:check` runs type checking, the build, and a Cloudflare dry run.
- `npm run deploy` builds and publishes `dist/` to the syumai-apps Worker.

The previous syumai.app redirect to syum.ai is disabled in Cloudflare.
The syum.ai zone has two Single Redirects for flappy and flappy3d.
Each sends a 301 to the matching syumai.app subdomain with the original
path and query. Keep the old hosts proxied for these rules to work.
