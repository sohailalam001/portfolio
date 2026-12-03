# Sohail Alam — Developer Portfolio

A responsive, single-page portfolio built with Vite and React. The interface uses a restrained bento layout, a floating translucent navigation bar, and persistent light/dark themes. Portfolio content is kept in plain JavaScript data modules so facts can be reviewed and updated independently of presentation.

The page also includes an interactive DevSprint request-flow diagram, an FAQ, and three no-login browser utilities. JSON formatting, password generation, and text counting run locally in the browser; the password tool uses `window.crypto.getRandomValues()` and does not send generated values to a server.

## Requirements

- Node.js 20.19+ or 22.12+ (Vite 7 requirement)
- npm
- A Vercel project for the `/api/contact` function
- Resend for email delivery and Upstash Redis REST for persistent rate limiting

## Local development

```sh
npm install
npm run dev
```

The static Vite development server serves the portfolio UI. The contact endpoint is a Vercel Function; use `vercel dev` with local server-side environment variables to exercise `/api/contact` locally. Never add credentials to a `VITE_*` variable.

## Project architecture

```text
api/contact.js               Same-origin contact endpoint and server-side controls
docs/                        Content and deployment notes
public/                      Static public assets, resume, robots and sitemap
src/components/               Page sections and reusable cards
src/data/                     Profile, project, service and skill content
src/hooks/                    Theme state and persistence
src/styles/                   Design tokens, glass treatment and responsive layout
src/test/                     Vitest, Testing Library and API tests
src/utils/                    URL and contact input validation helpers
```

`src/App.jsx` composes the page. Components import data; `src/data/` modules remain UI-independent. Add or update portfolio content in `profile.js`, `projects.js`, `services.js`, and `skills.js`. Verify all claims and links before publishing. Secondary project records marked `draft` stay hidden until verified details are supplied.

Update browser utility labels and descriptions in `src/data/tools.js`, and FAQ copy in `src/data/faq.js`. The request-flow diagram and engineering notes are presented in `src/components/ArchitectureBento.jsx`.

## Security controls

- `src/utils/url.js` permits HTTPS external URLs and safe root-relative URLs only. External links open with `rel="noopener noreferrer"`.
- Contact text is stripped of tags and control characters and bounded by field-specific length limits in the browser and API handler. React renders values as text; email delivery uses a plain-text body.
- The form includes a non-interactive honeypot and provides accessible validation, pending, success, error, and retry-cooldown states. These browser checks are convenience controls, not a security boundary.
- `api/contact.js` independently validates method, content type, payload size, exact HTTPS origin, known inquiry types, required fields, and a trusted Vercel `x-real-ip` header. A filled honeypot is accepted without delivery.
- The endpoint applies an atomic fixed-window limit of 3 valid submissions per IP per hour using Upstash Redis. It fails closed if the store is missing or unavailable. IP values are SHA-256 hashed before use as Redis keys.
- Email delivery uses Resend server-side. Provider and store credentials are not included in the client bundle. Vercel response headers set a restrictive CSP and standard browser security headers.
- `.gitignore` excludes local environment files; `.env.example` lists names and safe placeholders only.

## Environment variables

Copy `.env.example` for local server-side development and set real values only in an ignored local `.env` file or Vercel's encrypted environment settings.

| Variable | Purpose |
| --- | --- |
| `SITE_ORIGIN` | Exact production HTTPS origin allowed to submit the form (`https://sohaildevopscode.vercel.app`). |
| `RESEND_API_KEY` | Resend server API credential. |
| `CONTACT_FROM` | Sender identity verified with Resend. |
| `CONTACT_RECIPIENT` | Destination inbox (currently the supplied public email). |
| `UPSTASH_REDIS_REST_URL` | Upstash Redis REST endpoint. |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash REST bearer token. |

Do not deploy the contact form until the sender identity is verified with Resend, all variables are configured for the relevant Vercel environments, and the configured site origin exactly matches the deployed HTTPS domain.

## Tests and quality gates

```sh
npm run lint
npm test
npm run build
```

Vitest runs in jsdom. Tests cover theme persistence, navbar behavior, section rendering, URL and text sanitization, contact validation and cooldown, clipboard behavior, and contact API rejection/delivery paths. The production build should finish without warnings; lint is configured to fail on warnings.

## Vercel deployment

1. Import the repository into Vercel and select the Vite framework preset. The build command is `npm run build` and output directory is `dist`.
2. Add the six server-side variables above in Vercel's encrypted environment settings. Never prefix secrets with `VITE_`.
3. Set `SITE_ORIGIN` to `https://sohaildevopscode.vercel.app` for production. Canonical metadata, robots, and sitemap use this same origin.
4. Configure a Resend verified sender and an Upstash Redis REST database. The contact API intentionally returns 503 and sends nothing when the persistent limiter is unavailable.
5. Verify response headers and contact behavior in a Vercel preview and production deployment. Check the final CSP against actual assets before adding any host or directive.
6. Before release, replace `public/resume.pdf` with Sohail's approved resume and check every published content claim and link.

For rollback, use Vercel's previous deployment promotion. Keep the previous release available until the replacement's page, form, response headers, and static assets have been checked.
