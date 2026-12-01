# Security Policy

## Scope and deployment assumptions

This repository is a Vite + React portfolio intended for static deployment on Vercel. The initial scaffold does not collect or transmit personal data. A same-origin Vercel Function at `/api/contact` is planned for the contact form in Milestone 4; it must not be considered available until implemented, reviewed, and deployed with server-side controls.

## Reporting a concern

Please report suspected vulnerabilities privately to the repository owner through the contact method supplied by Sohail. Do not publish private contact details or vulnerability reports in this file. A dedicated security contact can be added when Sohail provides one.

## Secure development requirements

- Keep all submitted and externally sourced values untrusted. Render text as text; do not inject arbitrary HTML or use React's `dangerouslySetInnerHTML` for user-controlled content.
- Validate contact requests on the server even when the browser also validates them. Enforce request size and field limits, same-origin checks, a honeypot, and persistent server-side rate limiting. Fail closed if the limiter is unavailable.
- Use HTTPS-only validation for external data-driven URLs. Links opened in a new tab must include `rel="noopener noreferrer"`.
- Keep email-provider and rate-limit credentials exclusively in encrypted server-side deployment variables. Never use a `VITE_` prefix for secrets, commit populated environment files, or log contact message contents.
- Maintain the restrictive response headers in `vercel.json`. Review the Content Security Policy against actual deployed asset and API requirements before adding any source; do not add `unsafe-inline` or `unsafe-eval` without a documented, reviewed need.
- Add HSTS only after HTTPS is confirmed for the production domain and relevant subdomains. Do not enable preload casually.
- Keep dependencies current, review security advisories, and run lint, tests, and a production build before release.

## Secrets and environment configuration

`.env.example` contains variable names only. Use Vercel's encrypted environment-variable settings for real delivery and rate-limit credentials. Keep local `.env` files untracked. If a credential is exposed, revoke or rotate it promptly and review repository history and deployment logs for exposure.

## Supported versions

The supported production version is the currently deployed Vercel release. Security fixes should be made on the latest maintained version of the project and redeployed after the quality gates pass.
