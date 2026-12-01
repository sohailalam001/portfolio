# Security Policy

## Scope and deployment assumptions

This repository is a Vite + React portfolio intended for deployment on Vercel. The contact form submits personal data to the same-origin Vercel Function at `/api/contact`, which validates and forwards the message to the configured recipient through Resend. Contact delivery is unavailable until the required Vercel secrets and persistent Upstash rate limiter are configured.

## Reporting a concern

Please report suspected vulnerabilities privately to the repository owner through the contact method supplied by Sohail. Do not publish private contact details or vulnerability reports in this file. A dedicated security contact can be added when Sohail provides one.

## Secure development requirements

- Keep all submitted and externally sourced values untrusted. Render text as text; do not inject arbitrary HTML or use React's `dangerouslySetInnerHTML` for user-controlled content.
- Validate contact requests on the server even when the browser also validates them. The handler enforces POST, JSON content type, an 8 KiB body limit, strict field lengths and inquiry types, exact HTTPS origin matching, a honeypot, and a persistent Upstash rate limit (3 valid submissions per IP per hour). It fails closed if the limiter is unavailable and returns `Retry-After` when limited.
- Hash the trusted Vercel `x-real-ip` value before using it as a rate-limit key. Never trust client-provided forwarding chains or store raw IP addresses in the limiter.
- Send contact messages as plain text. Do not interpolate submitted data into HTML email, log message bodies, or expose provider error details.
- Use HTTPS-only validation for external data-driven URLs. Links opened in a new tab must include `rel="noopener noreferrer"`.
- Keep email-provider and rate-limit credentials exclusively in encrypted server-side deployment variables. Never use a `VITE_` prefix for secrets, commit populated environment files, or log contact message contents.
- Maintain the restrictive response headers in `vercel.json`. Review the Content Security Policy against actual deployed asset and API requirements before adding any source; do not add `unsafe-inline` or `unsafe-eval` without a documented, reviewed need.
- Add HSTS only after HTTPS is confirmed for the production domain and relevant subdomains. Do not enable preload casually.
- Keep dependencies current, review security advisories, and run lint, tests, and a production build before release.

## Secrets and environment configuration

`.env.example` contains variable names and public/non-secret placeholders only. Set `SITE_ORIGIN`, `RESEND_API_KEY`, `CONTACT_FROM`, `CONTACT_RECIPIENT`, `UPSTASH_REDIS_REST_URL`, and `UPSTASH_REDIS_REST_TOKEN` in Vercel's encrypted environment-variable settings. Keep local `.env` files untracked. If a credential is exposed, revoke or rotate it promptly and review repository history and deployment logs for exposure.

## Supported versions

The supported production version is the currently deployed Vercel release. Security fixes should be made on the latest maintained version of the project and redeployed after the quality gates pass.
