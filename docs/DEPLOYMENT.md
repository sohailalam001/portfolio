# Deployment checklist

## Vercel setup

1. Import this repository with the Vite preset; use `npm run build` and `dist` as the output directory. Vercel deploys `api/contact.js` as the `/api/contact` serverless function.
2. Create an Upstash Redis REST database and configure its URL and token as `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`.
3. Configure a Resend API key and verified sender identity as `RESEND_API_KEY` and `CONTACT_FROM`. Set `CONTACT_RECIPIENT` to the approved inbox.
4. Set `SITE_ORIGIN` to `https://sohaildevopscode.vercel.app` for production, without a path or trailing slash.
5. Keep the canonical metadata, `robots.txt`, and `sitemap.xml` aligned with `https://sohaildevopscode.vercel.app` if the production domain changes.
6. Replace the resume placeholder with the approved PDF and verify all portfolio facts and project links.

## Release checks

- `npm run lint`, `npm test`, and `npm run build` pass.
- Verify `Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, and `Permissions-Policy` on the deployed site.
- Submit a valid test inquiry through a Vercel preview and confirm delivery. Verify bad-origin, filled honeypot, and rate-limited requests do not deliver.
- Confirm the `SITE_ORIGIN` value matches the browser origin exactly and the rate limiter fails closed when credentials are unavailable.
- Check that the built client assets contain no delivery or Upstash credentials.

## Rollback

Use Vercel's previous deployment promotion if the release fails. Keep the prior deployment available until the page, static assets, response headers, and contact flow have been checked.
