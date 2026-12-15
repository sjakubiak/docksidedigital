# Dockside Digital website

The marketing site at https://docksidedigital.ca. React and Vite, hosted on Cloudflare as static files. There is no server, database or secrets.

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install packages |
| `npm run dev` | Run the site locally while editing |
| `npm run preview` | Build, then run it the way Cloudflare will |
| `npm run deploy` | Build and publish to Cloudflare |

## Cloudflare build settings

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

## Where things are

- Contact email: `client/src/lib/contact.ts`, and the search engine data in `client/index.html`
- Redirects from the old form pages: `client/public/_redirects`
- Meta Pixel ID: `vite.config.ts`
- Cloudflare settings: `wrangler.jsonc`
