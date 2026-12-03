# Adding a page

`middleware.ts` answers every address it does not know with the 404 page and
status 404. A new page that is not listed there **will return 404**, even
though the build succeeds and shows it in the route table.

## Steps

1. Create the page, once per language:
   - Slovenian: `app/(sl)/<path>/page.tsx` → `/<path>`
   - English: `app/(en)/en/<path>/page.tsx` → `/en/<path>`
2. In `middleware.ts`, add **both** addresses to `PAGES`: leading slash, no
   trailing slash, exact upper and lower case.
3. Metadata: add a function in `lib/metadata.ts` (canonical and language
   alternates), following `privacyMetadata`.
4. Pass the page's path to `<Header path="/<path>">`, so the language switch
   lands on the translation.
5. Add both addresses to `public/sitemap.xml` with their `hreflang` links
   (skip this for a page that is `noindex`).
6. Test the production build, not only `next dev`:

   ```bash
   npm run build
   npm run start
   ```

   Both new addresses must answer 200, and `/<path>-x` must answer 404.

## Other cases

| Adding | Also needed |
|---|---|
| A dynamic route (`[slug]`) | `PAGES` matches exact addresses only. Add a pattern test in `middleware.ts`. |
| A rewrite in `next.config.ts` | Add the **source** address to `PAGES`. |
| A redirect in `next.config.ts` | Nothing: redirects run before middleware. |
| A route handler under `app/api/` | Nothing: `/api/` is skipped. |
| A route handler elsewhere without a file extension | Add it to `PAGES`. |
| A public file with a new extension (for example `.pdf`) | Add the extension to `FILE`. |
| A service served from `/_vercel/` (for example Vercel Analytics) | Exclude `_vercel/` in the `matcher`, then check on a preview deployment. |

## Do not add

`/stran-ni-najdena` and `/en/page-not-found` are the 404 pages themselves. They
are left out on purpose, so visiting them directly also answers 404.
