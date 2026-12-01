# Engineering Blueprint — Sohail Alam Portfolio

**Status:** Proposed; no application code or packages have been created. Build work begins only after Sohail approves this plan.

## 1. Folder & File Architecture

Keep content in plain data modules, presentation in components, and behavior in hooks/utilities. Components must not own project, skill, or service copy. The contact submission boundary is a Vercel serverless function so spam controls and any mail-provider credentials stay server-side.

```text
portfolio/
├── api/
│   └── contact.js                 # Server-side validation, rate limit, delivery
├── docs/
│   ├── CONTENT.md                 # Verified facts/assets still needed from Sohail
│   └── DEPLOYMENT.md              # Vercel setup, environment variables, release steps
├── public/
│   ├── favicon.svg
│   ├── images/
│   │   ├── profile.webp           # Approved image, if supplied
│   │   └── projects/               # Optimized, rights-cleared project images
│   ├── manifest.webmanifest
│   └── robots.txt
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── components/
│   │   ├── About.jsx
│   │   ├── ContactForm.jsx
│   │   ├── FeaturedProject.jsx
│   │   ├── Footer.jsx
│   │   ├── HeroBento.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── ProjectsGrid.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── Services.jsx
│   │   ├── TechStack.jsx
│   │   └── ThemeToggle.jsx
│   ├── data/
│   │   ├── about.js                # Verified bio, role, location, availability
│   │   ├── navigation.js
│   │   ├── projects.js             # DevSprint and secondary project facts/URLs
│   │   ├── services.js
│   │   └── skills.js               # Categories and technologies, no ratings
│   ├── hooks/
│   │   ├── useClipboard.js
│   │   └── useTheme.js
│   ├── lib/
│   │   ├── safeUrl.js
│   │   └── validation.js
│   ├── styles/
│   │   ├── global.css
│   │   ├── tokens.css
│   │   └── components.css
│   └── test/
│       ├── setup.js
│       ├── accessibility.test.jsx
│       ├── theme.test.jsx
│       ├── safe-links.test.jsx
│       ├── contact-form.test.jsx
│       ├── spam-protection.test.js
│       └── clipboard.test.jsx
├── .env.example                   # Names and explanations only; no real secrets
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── PLAN.md
├── SECURITY.md
├── vercel.json
└── vite.config.js
```

`projects.js`, `skills.js`, and `services.js` export data only. Components import and render those exports; data modules never import components or styles. All personal details, project outcomes, testimonials, links, and service claims must be confirmed by Sohail before publication. If a fact is unavailable, omit it or mark it as content needed in `docs/CONTENT.md` rather than inventing it.

## 2. Design System & Anti-AI-Slop Rules

### CSS tokens

Define the following in `src/styles/tokens.css`. Theme selection uses `data-theme="light"` or `data-theme="dark"` on the document root; semantic tokens change while layout tokens remain stable.

```css
:root {
  color-scheme: light;
  --color-bg: #F7F7F5;
  --color-surface: #FFFFFF;
  --color-surface-raised: #FFFFFF;
  --color-text: #17191C;
  --color-text-muted: #62666D;
  --color-border: #E3E4E1;
  --color-accent: #315C4A;
  --color-accent-contrast: #FFFFFF;
  --color-focus: #2457D6;
  --color-error: #A12D2D;
  --color-success: #246544;

  --font-sans: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont,
    "Segoe UI", sans-serif;
  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-lg: 1.125rem;
  --text-xl: 1.25rem;
  --text-2xl: 1.5rem;
  --text-3xl: clamp(1.875rem, 4vw, 3rem);
  --text-display: clamp(2.5rem, 7vw, 5.5rem);
  --leading-tight: 1.05;
  --leading-heading: 1.15;
  --leading-body: 1.65;

  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.25rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-10: 2.5rem;
  --space-12: 3rem;
  --space-16: 4rem;
  --space-20: 5rem;
  --space-24: 6rem;

  --radius-sm: 0.5rem;
  --radius-md: 0.875rem;
  --radius-lg: 1.25rem;
  --radius-xl: 1.75rem;
  --radius-pill: 999px;
  --content-max: 76rem;
  --page-gutter: clamp(1rem, 4vw, 2.5rem);

  --glass-bg: rgb(255 255 255 / 76%);
  --glass-border: rgb(255 255 255 / 78%);
  --glass-shadow: 0 12px 40px rgb(20 25 30 / 10%);
  --glass-blur: saturate(155%) blur(18px);
}

[data-theme="dark"] {
  color-scheme: dark;
  --color-bg: #0B0D10;
  --color-surface: #13171C;
  --color-surface-raised: #191E24;
  --color-text: #F2F3F1;
  --color-text-muted: #A6ADB5;
  --color-border: #2B3138;
  --color-accent: #9BC6AE;
  --color-accent-contrast: #0B0D10;
  --color-focus: #A8C7FF;
  --color-error: #FF9B9B;
  --color-success: #9FD6B4;
  --glass-bg: rgb(19 23 28 / 78%);
  --glass-border: rgb(255 255 255 / 12%);
  --glass-shadow: 0 12px 40px rgb(0 0 0 / 30%);
}
```

Floating navbar glass: `background: var(--glass-bg)`, `border: 1px solid var(--glass-border)`, `backdrop-filter: var(--glass-blur)` and `-webkit-backdrop-filter: var(--glass-blur)`, with a solid translucent fallback under `@supports not`. Use this effect only on the navbar and a small number of overlays; cards use opaque surfaces for legibility. Respect `prefers-reduced-motion`; transitions are brief and never required to understand content.

### Craft rules

- No purple neon gradients, glowing blobs, gratuitous gradients, or decorative effects without a content purpose.
- No fake skill percentages, proficiency meters, arbitrary “years of experience,” or unsupported performance metrics.
- No fabricated testimonials, client logos, project outcomes, job titles, awards, or biography details.
- No buzzword filler (“innovative solutions,” “passionate ninja,” “cutting-edge”) or generic filler copy. Use Sohail’s concrete, reviewed language.
- Use a restrained palette, consistent spacing, real project screenshots where available, and purposeful typography. Avoid stock “AI portfolio” layouts and excessive pill/chip decoration.
- Keep every interaction keyboard-operable, visible focus states clear, text contrast accessible, and animation subdued.

## 3. Section-by-Section Content & UX Blueprint

### Floating Liquid Glass Navbar

- Keep the primary navigation intentionally short: `Work`, `Services`, `About`, and `Contact`. Architecture, Stack, Tools, and FAQ remain discoverable from the page content and are omitted from the top-level navbar to prevent crowding.
- Desktop: a wide floating pill centered near the top (up to `70rem`), with wordmark/name on the left, four section anchors centered in the middle, and the theme control plus one `Let's Talk` action aligned at the right edge.
- Tablet and mobile: switch to a compact floating bar before the desktop links run out of space; show name/mark, a clear contact action, and accessible menu button. The expanded menu presents the same four anchors plus theme control and closes on selection/Escape. No hover-only controls.
- Anchor targets have scroll offset for the fixed bar. Active section indication is subtle and does not replace link labels.

### Hero Bento

- Desktop: asymmetrical 12-column grid. Main intro occupies roughly 7 columns; a verified portrait or intentional typographic identity card occupies 5. A narrow supporting row can show location/availability and selected links only when verified.
- Mobile: one-column order: greeting/name and clear role statement, short specific supporting copy, primary contact action, then optional identity and social cards. No tiny text inside decorative cards.
- The first screen states who Sohail is, what he builds, and the next action without unsupported claims.

### Featured Project Spotlight — DevSprint

- Desktop: one large project feature spanning the content grid, with project name, concise verified problem/solution summary, real screenshot/demo, technology labels, and explicit live/demo and source links when available.
- Mobile: stacked image, title and summary, technology list, then large, clearly labeled links. Images have useful alt text or empty alt when decorative.
- Include only facts supplied or verified by Sohail; avoid invented metrics and descriptions of unconfirmed features.

### Secondary Projects

- Desktop: two or three consistent cards in a responsive grid; each uses the same restrained hierarchy for title, short description, technologies, and verified links.
- Mobile: single-column cards with readable spacing and full-width tap targets. Hide the section if there are no approved projects rather than filling it with placeholders.

### Freelance Services

- Desktop: concise service cards in a two/three-column row, describing deliverables and a clear inquiry action.
- Mobile: vertical cards with service name, plain-language scope, and contact link.
- Offerings and scope require Sohail’s confirmation. No guarantees, fabricated client proof, or pricing unless explicitly provided.

### Categorized Tech Stack

- Desktop: grouped lists (for example, Frontend, Backend, Tools) in compact bento cards.
- Mobile: same categories stacked with semantic headings and simple text labels.
- `skills.js` stores labels and categories only. No scores, progress bars, implied certification, or unsupported expertise levels.

### About

- Desktop: readable text card paired with a verified portrait or a second text card; use a comfortable line length.
- Mobile: text first, optional portrait after; preserve heading hierarchy and avoid a long unbroken bio.
- Use a personal, factual first-person account provided by Sohail. Omit unknown personal details.

### Contact Form

- Desktop: two-column contact area, concise invitation and verified contact alternatives on one side; labeled form on the other.
- Mobile: stack invitation, optional contact alternatives, then form. Fields: name, email, message; hidden honeypot; visible privacy/response expectation only if accurate. Clear inline errors, pending state, success state, and retryable failure state.
- Labels are persistent (not placeholder-only); announce errors/status to assistive technology. Submit to same-origin `/api/contact`. Never expose mail credentials in browser code.

Across all sections, use a CSS grid that collapses cleanly at tablet/mobile widths, avoid horizontal overflow, keep a logical reading order in the DOM, and use semantic landmarks and one page-level `h1`.

### Responsive engineering is continuous

- Responsiveness is a requirement in every milestone, not a final polish pass. Any component or style change must be checked at narrow mobile (320px), common mobile (375–430px), tablet (768px), compact laptop (1024px), desktop (1440px), and wide desktop (1920px) widths where applicable.
- At each milestone, verify no horizontal page overflow, clipped text/actions, overlapping navbar controls, inaccessible off-screen menus, broken grid order, or undersized touch targets. Check portrait and landscape behavior for navigation and dense cards.
- Use content-driven breakpoints: switch the navbar to its compact menu before its links/actions collide; avoid duplicate conflicting breakpoint rules and viewport-width sizing that causes edge overflow. Keep grids at one column on narrow phones, then add columns only when cards have enough readable width.
- Include responsive regressions in component tests where behavior is testable, and complete a browser viewport review at each milestone. Record any known responsive limitation in the milestone report rather than deferring it silently.

## 4. Security & Hardening Architecture

The build includes root `SECURITY.md` and `vercel.json`; these are planned deliverables, not yet created.

### Contact submission and XSS controls

- Client validation improves feedback; the serverless `api/contact.js` repeats all validation and is authoritative. Set a small request body limit, accept only expected fields/content types, normalize line endings, trim input, enforce length limits, and reject malformed values.
- Treat all submitted text as untrusted. Render no user content as HTML; do not use `dangerouslySetInnerHTML`. React text interpolation escapes content. Do not send untrusted text into HTML templates without context-aware escaping; prefer plain-text email content.
- Validate email format with bounded input and reasonable syntax checks, not an over-restrictive regex. Return generic errors that do not reveal provider details. Avoid logging message bodies or personal data.
- Add a hidden, labeled-for-bots honeypot field that is excluded from keyboard and screen-reader navigation. A filled honeypot is rejected without delivery.
- Enforce server-side rate limits keyed using a trusted platform-provided client IP and a managed persistent store/provider. Configure the limit and retention deliberately; serverless in-memory counters are not reliable. Fail closed if the limiter is unavailable. Add a minimum completion-time check only as a supplementary signal, never the sole defense.
- No API keys are shipped to the client. Delivery credentials and limiter credentials are Vercel environment secrets, read only by the server function. Document variable names, never values, in `.env.example` and deployment docs.
- Apply request origin checks for the same-site endpoint, with explicit production origin configuration; do not mistake CORS for spam protection. Return no permissive wildcard CORS headers.

### Safe links

- `src/lib/safeUrl.js` accepts only absolute `https://` URLs for external project/social links, parses with `URL`, rejects credentials and malformed hosts, and returns no link for rejected input. Internal anchors/routes are handled separately.
- Every new-tab external link has `target="_blank" rel="noopener noreferrer"`. Safe URL validation is applied before rendering data-driven external links; tests cover unsafe schemes such as `javascript:` and `data:`.

### Vercel headers

`vercel.json` applies headers to all routes and serves `/api/contact` as a function. Start with this restrictive policy, then adjust only for actual documented requirements (for example, a chosen image host). Keep scripts self-hosted and avoid inline scripts/styles so CSP does not need `unsafe-inline` or `unsafe-eval`.

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "Content-Security-Policy", "value": "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; upgrade-insecure-requests" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=(), payment=()" }
      ]
    }
  ]
}
```

Deploy headers with the production domain and form endpoint verified. Add HSTS only after HTTPS is confirmed for the domain and all relevant subdomains; then use `Strict-Transport-Security: max-age=31536000; includeSubDomains` as appropriate. Avoid `preload` until deliberately submitted and verified. The CSP is a baseline that must be checked against the deployed app’s actual asset needs.

### Secrets and repository hygiene

- `.gitignore` excludes `node_modules/`, `dist/`, `.vercel/`, local `.env*` files (with an exception for `.env.example`), coverage, logs, and OS/editor noise.
- Never commit credentials, private keys, personal contact data not intended for publication, provider payloads, or production environment files. Use Vercel encrypted environment variables and rotate any value accidentally exposed.
- `SECURITY.md` documents supported deployment assumptions, reporting contact (only once Sohail supplies one), secret handling, and dependency/update expectations. Do not invent a disclosure email.

## 5. Automated Testing & Quality Gate Strategy

Use Vitest with `@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom`, and a jsdom environment. Configure a shared setup file and deterministic mocks for localStorage, clipboard, and `fetch`. Keep tests focused on observable behavior.

- `accessibility.test.jsx`: semantic landmarks and heading structure, accessible names/labels, keyboard use of nav/menu/theme/form controls, visible focus-related behavior where testable, and automated axe checks if included as a dependency. Check reduced-motion styling via targeted CSS review because jsdom does not render motion.
- `theme.test.jsx`: light default, toggle updates root theme and accessible label, persistence survives remount, invalid stored values safely fall back, and storage failures do not break rendering.
- `safe-links.test.jsx`: HTTPS links render; malformed, credentialed, `javascript:`, `data:`, and non-HTTPS external URLs are omitted; each new-tab link includes `noopener noreferrer`.
- `contact-form.test.jsx`: required fields, email/message validation, length boundaries, pending/duplicate submission behavior, server rejection, success/failure announcements, and no unsafe HTML rendering.
- `spam-protection.test.js`: API handler rejects filled honeypot, malformed/oversized payloads, bad origin/content type, and rate-limited requests; limiter failure blocks delivery; valid submissions call delivery without returning secrets. Mock limiter and delivery adapters.
- `clipboard.test.jsx`: copy action writes the intended address/text, success/failure feedback is accessible, and unavailable clipboard APIs degrade gracefully.

Quality gate for each milestone: ESLint must report zero errors and warnings; tests relevant to that milestone pass; `npm run build` completes with zero warnings. Add explicit package scripts for `lint`, `test`, and `build` when package setup is approved. Review the production bundle for leaked environment values and browser console errors before release. No milestone is considered complete until its listed checks, manual responsive review at the viewport widths above, and keyboard review pass.

## 6. Phased Execution Roadmap (Milestones 1–5)

Each milestone is a small review point. After approval of this plan, implement only Milestone 1, report changed files and verification, then wait for approval to proceed to the next milestone.

1. **Foundation and project shell:** Confirm available content/assets and deployment assumptions; initialize Vite + React JavaScript, scripts, ESLint, Vitest/testing-library, architecture directories, CSS tokens/reset, and a minimal responsive app shell. Check the shell at mobile, tablet, and desktop sizes; verify lint, initial tests, and warning-free production build.
2. **Content model and core portfolio layout:** Add data-only modules and build the compact navbar, hero, DevSprint feature, secondary projects, services, skills, and about sections. Use verified content only. Review each section at the defined viewport widths while building; check semantic structure and safe-link behavior.
3. **Themes and interaction polish:** Implement persistent light/dark theme, accessible mobile navigation, reduced-motion behavior, focus states, and clipboard interaction. Run theme, accessibility, and clipboard tests plus responsive keyboard review in both themes.
4. **Contact and security hardening:** Implement validated accessible form, same-origin serverless handler, honeypot, persistent server-side rate limiting, secure delivery configuration, URL safety, `SECURITY.md`, `.gitignore`, and `vercel.json`. Check that form labels, errors, buttons, and layout remain usable on mobile and desktop. Test rejection paths and confirm no secrets enter client bundle.
5. **Release readiness:** Run the full suite, ESLint with zero warnings, and production build with zero warnings; inspect bundle and headers, exercise production preview at mobile/tablet/desktop widths, verify deployment configuration and content approval, and document launch/rollback steps. Deploy only after Sohail approves the reviewed release candidate.

**Approval checkpoint:** Review this blueprint and provide corrections or approval. No application files or packages are to be created until the plan is approved.
