# asciified

A tiny ASCII art API (powered by [figlet](https://www.npmjs.com/package/figlet)) with a static landing page. Runs on Cloudflare Pages: static files in `public/` plus Pages Functions in `functions/`. No frameworks, no external requests.

## REST API

### [GET] /api/v2/ascii

- **text**: the text to asciify (max 200 characters)
- **font** (optional): the font, falls back to `Standard`

Returns the asciified text as `text/plain`.

```
curl -sf "https://<host>/api/v2/ascii?text=Example+text&font=ANSI+Shadow"
```

### [GET] /api/v2/fonts

Returns the list of available fonts as JSON.

## Development & deployment

- `npm run dev` generates the font loaders and serves the site with `wrangler pages dev` on http://localhost:8788.
- `npm run build` generates `functions/_fonts.generated.ts` from `scripts/fonts.json`.
- Pushes to `main` deploy via `.github/workflows/deploy.yml`, which needs the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repository secrets.

## License

Released under the [GNU GPL v3](LICENSE).
