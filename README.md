# Greenification — PT Green Cold website

Next.js (App Router) version of the Green Cold site: navbar, sector pages, one Services page,
and the searchable Project Passport library. Every page is pre-rendered as static HTML.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. `npm run build` checks types and builds the production site.

## Deploy on Vercel

1. Push this folder to a GitHub repository (or the parent folder; then set **Root Directory**
   to `Greenification` in the Vercel project settings).
2. In Vercel: **Add New → Project → Import** the repository. The framework is detected as
   Next.js; keep the default build command.
3. Add the domain (e.g. `www.green-cold.co.id`) under **Settings → Domains**.

`lib/site.ts` → `DOMAIN` is used for canonical URLs, the sitemap and share links. Change it if
the site goes live on a different domain.

## Where to edit

| What | File |
|---|---|
| Project Passports (add, edit, copy) | The Google Sheet, see **SHEET-SETUP.md**. Without a sheet connected: `data/passports.csv` |
| How sheet rows become passport fields | `lib/passports.ts` |
| Sectors, services, which systems each sector uses, contact details | `lib/site.ts` |
| Passport field layout (figures, bar, checks, tags, image) | `components/PassportField.tsx` |
| Diagrams and other images | `public/assets/` |
| Styles | `app/globals.css` |

Passports with `sample: true` are examples/templates: they show a warning banner, are set to
`noindex` and are left out of `sitemap.xml`.

`/credentials/fields/` is an internal reference page that shows every field option next to the
data that produces it. It is not linked from the site and is `noindex`.

The logo, header photo and footer map load from `https://www.green-cold.co.id/img` (`IMG` in
`lib/site.ts`). Copy them into `public/img` and set `IMG = "/img"` to serve them from Vercel.
