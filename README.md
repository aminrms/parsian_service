# Parsian Service

A Persian RTL appliance repair website for Alborz, rebuilt from the supplied HTML using the Next.js App Router.

## Run locally

Requires Node.js 24 or newer.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. Run `npm run typecheck` to check types. Use `npm run build` and `npm start` for production.

## Deploy

Set `SITE_URL` to the public HTTPS origin before building. Next.js uses it for canonical and social URLs, robots metadata, structured data and the sitemap. See [.env.example](.env.example).

Run on a Node.js host with a persistent writable filesystem. Set `REQUEST_DB_PATH` to an absolute path on a persistent volume or keep the default `data/requests.sqlite` on a persistent filesystem. Run the application with one shared database file. The database is created on the first request or lookup and stores the tracking code, appliance type and creation time. The customer sends their contact information and repair details through a prefilled WhatsApp message. Support confirms receipt and schedules the appointment in WhatsApp.

Legacy tracking codes can still be checked in the browser that created them if the site is served from the same origin.

The site self-hosts the supplied Peyda FaNum font in three weights. The shadcn/ui form controls live in `components/ui` and use the site's CSS theme tokens.
