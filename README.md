# School For Schools — Frontend

School For Schools is a Next.js application for the School For Schools education platform. The application presents the company, its education technology products, ERP/SchoolsOS offering, robotics and STEM programs, contact flows, legal pages, and CMS-managed content.

The frontend is built with the Next.js App Router and React. Most page content is managed by Strapi and is loaded through Next.js API routes or server-side Strapi utilities.

## Contents

- [Quick start](#quick-start)
- [Available commands](#available-commands)
- [Application architecture](#application-architecture)
- [Request and data flow](#request-and-data-flow)
- [Active routes](#active-routes)
- [Folder and file structure](#folder-and-file-structure)
- [Homepage flow](#homepage-flow)
- [Strapi and API integration](#strapi-and-api-integration)
- [Environment variables](#environment-variables)
- [Images and mixed-content handling](#images-and-mixed-content-handling)
- [Ngrok and HTTPS development](#ngrok-and-https-development)
- [Forms and external integrations](#forms-and-external-integrations)
- [Styling and UI components](#styling-and-ui-components)
- [Quality checks](#quality-checks)
- [Deployment](#deployment)
- [Strapi migration](#strapi-migration)
- [Troubleshooting](#troubleshooting)
- [Development conventions](#development-conventions)
- [Known follow-up work](#known-follow-up-work)

## Quick start

### Prerequisites

Install:

- Node.js 22 or a compatible current LTS version
- npm
- Access to the configured Strapi instance for CMS-backed content

### Install dependencies

```bash
npm install
```

### Configure environment variables

Copy the example file:

```bash
cp env.example .env.local
```

Update `.env.local` with the Strapi URL used by the environment. Never commit `.env.local`, API tokens, or other secrets.

### Run locally

```bash
npm run dev
```

Open:

- http://localhost:3000 — primary homepage
- http://localhost:3000/new-home — explicit homepage route

The root route `/` and `/new-home` currently render the same new-home implementation.

## Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local Next.js development server |
| `npm run build` | Create and validate an optimized production build |
| `npm run start` | Start the production build |
| `npm run lint` | Run ESLint across the repository |
| `npm run typecheck` | Run TypeScript without emitting files |
| `npm run migrate:export` | Export configured Strapi content |
| `npm run migrate:import` | Import previously exported Strapi content |
| `npm run migrate` | Run the Strapi export and import workflow |

Recommended validation before delivery:

```bash
npm run lint
npm run typecheck
npm run build
```

## Application architecture

The application uses the Next.js App Router:

```
Browser request
    |
    v
app/<route>/page.tsx
    |
    v
Page composition and shared components
    |
    +--> /api/* Next.js proxy routes
    |        |
    |        v
    |     Strapi CMS
    |
    +--> lib/strapi.ts for server-side Strapi requests
    |
    v
Rendered HTML and client-side interactions
```

### Server and client components

- Route files under `app/**/page.tsx` are server components by default.
- Components using `useState`, `useEffect`, browser APIs, animations, or event handlers use `"use client"`.
- Client components normally call local `/api/*` routes instead of calling Strapi directly from the browser.
- Server-side code can use `lib/strapi.ts` to construct URLs, headers, and media URLs.

### Global application shell

`app/layout.tsx` wraps every route with:

- Inter and Montserrat fonts
- Global CSS
- Navbar
- Global preloader
- Scroll-to-top control
- Google Analytics
- Vercel Analytics when running on Vercel
- Dynamic favicon data from Strapi

Changes to `app/layout.tsx` affect every page and should be tested across the full route set.

## Request and data flow

A typical new-home section follows this pattern:

1. A component in `components/new-home/` mounts in the browser.
2. It requests a local endpoint such as `/api/main-hero`.
3. The route in `app/api/main-hero/route.ts` requests Strapi server-side.
4. The route returns JSON to the component.
5. The component maps the response into its UI state.
6. Loading and fallback states are rendered if the request is slow or unavailable.

This proxy design prevents browser CORS and mixed-content problems and keeps the CMS request boundary inside the Next.js application.

## Active routes

### Public pages

| Route | File | Purpose |
| --- | --- | --- |
| `/` | `app/page.tsx` | Primary homepage; renders new-home |
| `/new-home` | `app/new-home/page.tsx` | Explicit new-home route |
| `/SchoolsOS` | `app/SchoolsOS/page.tsx` | SchoolsOS/ERP product page |
| `/robotics-ai-stem` | `app/robotics-ai-stem/page.tsx` | Robotics and STEM program |
| `/about-us` | `app/about-us/page.tsx` | Company and organization information |
| `/our-leaders` | `app/our-leaders/page.tsx` | Leadership information |
| `/contact` | `app/contact/page.tsx` | Contact form, map, and support information |
| `/resources` | `app/resources/page.tsx` | Resources/game page |
| `/privacy-policy` | `app/privacy-policy/page.tsx` | Privacy policy |
| `/terms-and-conditions` | `app/terms-and-conditions/page.tsx` | Terms and conditions |
| `/delete-account` | `app/delete-account/page.tsx` | Account deletion instructions |

### Metadata routes

- `/robots.txt` is generated by `app/robots.ts`.
- `/sitemap.xml` is generated by `app/sitemap.ts`.

The sitemap contains public marketing, product, contact, resource, and legal pages. Internal API routes are excluded from crawling.

The old `/home` and `/old-home` routes are no longer part of the application. The root route uses the new-home implementation, while the backup robotics route remains separately available and is excluded from crawling.

## Folder and file structure

```
.
├── app/
│   ├── layout.tsx                 # Global HTML shell and shared providers
│   ├── page.tsx                   # Root route; renders new-home
│   ├── globals.css                # Global Tailwind/CSS styles
│   ├── robots.ts                  # robots.txt metadata route
│   ├── sitemap.ts                 # sitemap.xml metadata route
│   ├── new-home/
│   │   ├── page.tsx               # Explicit /new-home route
│   │   └── components/
│   │       └── home-content.tsx   # New homepage composition
│   ├── SchoolsOS/
│   │   └── page.tsx               # ERP/SchoolsOS route
│   ├── robotics-ai-stem/
│   │   └── page.tsx               # Robotics/STEM route
│   ├── backup-robotics-ai-stem/   # Backup route; not indexed
│   ├── about-us/
│   ├── our-leaders/
│   ├── contact/
│   ├── resources/
│   ├── privacy-policy/
│   ├── terms-and-conditions/
│   ├── delete-account/
│   └── api/
│       └── <content-endpoint>/
│           └── route.ts            # Server-side Strapi proxy route
│
├── components/
│   ├── new-home/                  # Active homepage sections
│   ├── erp/                       # SchoolsOS/ERP sections
│   ├── tech-lab-setup/            # Robotics/STEM sections
│   ├── contact/                   # Contact page sections
│   ├── ui/                        # Reusable Radix/shadcn-style primitives
│   ├── ScrollToTop/               # Scroll-to-top interaction
│   ├── navbar.tsx                 # Shared navigation
│   ├── global-preloader.tsx       # Global loading/preloader wrapper
│   ├── footer.tsx                 # Legacy footer kept only if referenced
│   ├── theme-provider.tsx         # Theme provider utility
│   └── testimonials.tsx           # Shared/legacy testimonial component
│
├── hooks/
│   ├── use-mobile.ts              # Mobile breakpoint hook
│   └── use-toast.ts               # Toast state hook
│
├── lib/
│   ├── strapi.ts                  # Strapi URL, headers, fetch, media helpers
│   └── utils.ts                   # cn() and HTTPS image proxy helper
│
├── public/
│   ├── images/                    # Local image and SVG assets
│   ├── animations/                # Local animation JSON files
│   ├── flappy-game/               # Resource page game assets
│   ├── metaimages/                # Social/share metadata images
│   └── favicon.ico                # Static fallback favicon
│
├── scripts/
│   ├── migrate-strapi.js          # Strapi export/import script
│   ├── README.md                  # Migration script notes
│   └── strapi-export/             # Generated migration output
│
├── styles/
│   └── globals.css                # Additional legacy style entry
│
├── next.config.mjs                # Next.js image and framework configuration
├── eslint.config.mjs              # ESLint flat configuration
├── tsconfig.json                  # TypeScript configuration
├── postcss.config.mjs             # PostCSS/Tailwind integration
├── components.json                # UI component generator configuration
├── env.example                    # Environment variable template
├── Jenkinsfile                    # CI/CD deployment pipeline
└── package.json                   # Scripts and dependencies
```

## Homepage flow

The active homepage is composed in `app/new-home/components/home-content.tsx`:

1. `MainHero`
   - Loads hero/video content from `/api/main-hero`.
2. `WhyGoForUsSection`
   - Loads content from `/api/why-go-for-us`.
3. `SolutionsForSchoolsSection`
   - Loads solution tabs and media from `/api/solutions-for-schools`.
4. `ErpWorksSection`
   - Dynamically loaded; uses `/api/sfs-erp-works-for-everyone`.
5. `LabDesignedSection`
   - Dynamically loaded; uses `/api/labs-designed-for-the-future`.
6. `VouchingSection`
   - Dynamically loaded; uses `/api/vouching-for-us`.
7. `TeamShowcaseSection`
   - Dynamically loaded; uses `/api/here-for-you`.
8. `ErpGetDemoSection`
   - Dynamically loaded; loads contact form configuration from Strapi.
9. `Footer`
   - Dynamically loaded; uses `/api/footer`.

The following are intentionally not part of the current new-home flow:

- The old offerings components
- The old hero-section components
- The ladder-climber components
- The old `/home` and `/old-home` page compositions

## Strapi and API integration

### Central Strapi utilities

Use `lib/strapi.ts` for server-side Strapi operations:

- `STRAPI_CONFIG` — base URL and optional token
- `getStrapiUrl(endpoint)` — joins the configured base URL and endpoint
- `getStrapiHeaders()` — adds JSON and optional bearer headers
- `fetchStrapi(endpoint)` — fetches JSON and handles failed responses
- `getStrapiMediaUrl(path)` — converts relative media paths to absolute URLs

### API route responsibilities

API routes under `app/api/` provide a same-origin boundary for browser requests.

| Endpoint group | Used for |
| --- | --- |
| `main-hero` | Homepage hero/video |
| `why-go-for-us`, `whysfs` | Why-school content |
| `solutions-for-schools` | Solution tabs and media |
| `sfs-erp-works-for-everyone` | ERP workflow cards |
| `labs-designed-for-the-future` | Lab/program content |
| `vouching-for-us`, `testimonials` | Testimonials and proof |
| `here-for-you` | Team/showcase content |
| `footer`, `logo`, `navbar`, `fav-icons` | Shared branding and navigation |
| `image-proxy` | HTTPS-safe image proxy |
| `erp-*`, `traditional-erp-vs-school`, `upgrade-sfs-erp-section` | ERP page content |
| `robotics-ai-stem-*` | Robotics page content |
| `contact`-related routes | Contact and demo form content |

When adding a new CMS-backed section:

1. Confirm the Strapi content type and populate query.
2. Add or update a route under `app/api/<name>/route.ts`.
3. Read Strapi only from the route or server-side utility.
4. Call the same-origin route from client components.
5. Add loading, empty, and error states.
6. Test the route in both local HTTP and HTTPS/ngrok environments.

## Environment variables

The template is in `env.example`. Use `.env.local` locally.

| Variable | Required for | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_STRAPI_BASE_URL` | Frontend/CMS | Base Strapi URL |
| `NEW_STRAPI_URL` | Migration import | Destination Strapi URL |
| `NEW_STRAPI_API_TOKEN` | Authenticated CMS/migration | Strapi bearer token |
| `OLD_STRAPI_URL` | Migration documentation/workflow | Source Strapi URL |
| `VERCEL` | Optional | Enables Vercel Analytics when set to `1` |

Important:

- Do not commit `.env.local`, API tokens, or credentials.
- `NEXT_PUBLIC_*` variables can be exposed to the browser; never put secrets in them.
- Keep the Strapi base URL consistent between local, staging, and production.
- Restart `npm run dev` after changing environment variables.

## Images and mixed-content handling

Strapi may return image URLs using HTTP while the website is served over HTTPS. Browsers block these requests as mixed content.

`lib/utils.ts` contains `ensureHttpsImageUrl()`, which:

- Detects whether the current browser page uses HTTPS.
- Leaves HTTPS URLs unchanged.
- Converts relative media paths into absolute Strapi URLs.
- Uses `/api/image-proxy?url=...` for HTTP image URLs on HTTPS pages.
- Avoids proxying videos because video streaming requires range-request behavior.

Use the helper when a client component receives a CMS image URL:

```tsx
const imageUrl = ensureHttpsImageUrl(mediaUrl)
```

`next.config.mjs` also lists approved remote image hosts for Next Image. If a new CMS host is introduced, add its exact hostname and upload path there.

## Ngrok and HTTPS development

### Why ngrok can fail

When ngrok serves the local site over HTTPS:

- Direct browser requests to an HTTP Strapi URL become mixed-content requests.
- Direct browser requests can fail because Strapi may not allow the ngrok origin through CORS.
- HTTP images can be blocked even when API requests succeed.

### Recommended flow

Use the Next.js proxy routes:

```
Browser / ngrok HTTPS
        |
        v
Next.js /api/*
        |
        v
Strapi server
```

Run:

```bash
npm run dev
ngrok http 3000
```

Open the HTTPS ngrok URL and check the browser console.

### If content still fails

1. Confirm `NEXT_PUBLIC_STRAPI_BASE_URL` points to the correct Strapi server.
2. Restart the development server.
3. Check the failing `/api/*` request in the browser Network tab.
4. Check the Next.js terminal logs.
5. Check whether the Strapi content type is published.
6. Check that images use `ensureHttpsImageUrl()`.
7. Confirm the image host is listed in `next.config.mjs`.
8. Verify that the Strapi server is reachable from the server environment.

The detailed historical notes are also available in:


## Forms and external integrations

### Demo/contact forms

The demo sections load field configuration from Strapi. The page normally:

1. Requests form metadata from a local API route or Strapi endpoint.
2. Builds the fields from the CMS response.
3. Validates user input.
4. Submits the form payload to the configured backend.
5. Displays success or error feedback.

When changing a form, test:

- Empty required fields
- Invalid email
- Long text input
- API failure
- Successful submission
- Mobile layout
- HTTPS/ngrok behavior

### Analytics

The global layout loads Google Analytics through `next/script`. Vercel Analytics is rendered only when `VERCEL=1`.

### External resource game

The resources page embeds the external game URL in an iframe. Changes to the external game are outside this repository and should be tested separately.

## Styling and UI components

- Tailwind CSS is used throughout the application.
- `app/globals.css` contains the primary global styles.
- `components/ui/` contains reusable UI primitives based on Radix and shadcn-style patterns.
- `lib/utils.ts` exposes `cn()` for merging Tailwind class names.
- Framer Motion is used for animation and transitions.
- Lucide and React Icons are used for icons.

Avoid changing global styles to solve a local component problem. Prefer local component classes first.

## Quality checks

The repository uses:

- ESLint 9 with Next.js Core Web Vitals rules
- TypeScript strict mode
- Next.js production compilation

Run:

```bash
npm run lint
npm run typecheck
npm run build
```

Current policy:

- ESLint errors must be fixed before delivery.
- Existing image optimization and hook dependency diagnostics are warnings and should be handled during focused performance/refactor work.
- React effect/purity diagnostics are warnings because changing those patterns can affect existing UI behavior.
- TypeScript build errors must not be suppressed.


## Deployment

Deployment is defined in `Jenkinsfile`.

The pipeline broadly:

1. Checks out the configured deployment branch.
2. Connects to the deployment server through Jenkins credentials.
3. Installs Node dependencies.
4. Runs `npm run build`.
5. Starts or restarts the PM2 application.
6. Saves the PM2 process state.
7. Verifies the running PM2 process.

Production deployment prerequisites:

- Jenkins credentials are configured.
- The deployment server has Node.js and PM2.
- The server has the correct `.env.local` or environment variables.
- The Strapi server is reachable from the deployment server.
- The Git branch configured in Jenkins contains the intended release.
- The build passes locally before triggering deployment.

Do not put credentials in source files or commit Jenkins secrets.

## Strapi migration

Migration scripts are in `scripts/migrate-strapi.js`.

Configure the source and destination:

```env
OLD_STRAPI_URL=https://old-strapi.example.com
NEW_STRAPI_URL=https://new-strapi.example.com
NEW_STRAPI_API_TOKEN=your-token
```

Commands:

```bash
npm run migrate:export
npm run migrate:import
npm run migrate
```

Important migration notes:

- Test on staging first.
- Confirm the destination content types exist.
- Media files are not automatically migrated by the current script.
- Relations and media references may need manual correction.
- Never run an import against production without a backup and approval.
- Review generated files under `scripts/strapi-export/` before importing.

More detailed migration instructions are in:

- `scripts/README.md`

## Troubleshooting

### The page is blank

1. Check the browser console.
2. Check the Next.js terminal output.
3. Check the failing API request.
4. Confirm CMS data exists and is published.
5. Confirm the component has a loading and empty state.
6. Run `npm run typecheck`.

### API request returns 404

- Confirm the local route exists under `app/api/`.
- Confirm the Strapi content type name.
- Confirm the populate query.
- Confirm the configured Strapi base URL.
- Check whether the content type was renamed in Strapi.

### Images do not load

- Check the returned media URL.
- Check whether the page is HTTP or HTTPS.
- Use `ensureHttpsImageUrl()` for client-rendered CMS images.
- Add the host to `next.config.mjs` if using `next/image`.
- Check the `/api/image-proxy` response.

### TypeScript fails after changing routes

1. Stop the development server.
2. Remove only generated `.next/` output if it contains stale route types.
3. Run `npm run typecheck`.
4. Run `npm run build`.

The `.next/` directory is generated and ignored by Git.

### Lint fails

- Fix errors first.
- Treat warnings as follow-up work unless they affect the changed component.
- Do not disable a rule globally to hide a real bug.
- If a rule is intentionally relaxed, document the reason in `eslint.config.mjs`.

### Strapi migration fails

- Check the source and destination URLs.
- Check token permissions.
- Verify the destination content types.
- Check the migration terminal output.
- Confirm that the API is reachable from the machine running the script.

## Development conventions

### Naming

The current codebase contains historical naming variations. For new code, prefer:

- Route folders: lowercase kebab-case
- React components: descriptive kebab-case filenames with PascalCase exports
- Hooks: `use-*.ts`
- Utilities: descriptive kebab-case filenames
- API route folders: lowercase kebab-case
- Constants: `UPPER_SNAKE_CASE` when genuinely constant

Do not rename existing files only for style without checking all imports and testing the affected routes.

### Component responsibilities

- Keep route composition in `app/**/page.tsx`.
- Keep reusable UI in `components/`.
- Keep CMS request logic in API routes or `lib/strapi.ts`.
- Keep formatting and URL helpers in `lib/utils.ts`.
- Keep browser-only behavior in client components.
- Keep large below-the-fold sections dynamically imported when appropriate.

### CMS data safety

CMS responses are external input. Components should:

- Handle missing data.
- Avoid assuming arrays are always populated.
- Provide loading and error states.
- Avoid rendering untrusted HTML unless the source and sanitization strategy are understood.
- Avoid exposing API tokens in client bundles.

### Before opening a pull request

```bash
npm run lint
npm run typecheck
npm run build
git status --short
```

Also manually test the changed route at desktop and mobile widths.

## Known follow-up work

The following items are intentionally documented but not part of the current maintenance scope:

- Review dependency security advisories with controlled upgrades.
- Reduce the remaining ESLint warnings.
- Replace eligible raw `<img>` tags with `next/image`.
- Centralize remaining hardcoded Strapi URLs.
- Review old documentation that references removed legacy components.
- Review large or duplicate public assets.
- Remove unused data exports only after confirming they are not needed for migration, design, or future development.
- Consider removing or redirecting the backup robotics route after confirming the client no longer needs it.

## Historical documentation

The following files contain useful background but may describe earlier implementations:

- `DESIGN_PRINCIPLES.md` — design system and visual principles — detailed Strapi migration guide — HTTP image and HTTPS proxy behavior — ngrok/CORS/mixed-content troubleshooting — earlier performance audit and recommendations
- `scripts/README.md` — migration script-specific notes

When historical documentation conflicts with the current source code, the current source code and this README are authoritative.

