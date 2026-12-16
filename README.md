# School For Schools (SFS) — Frontend Web Platform

![Next.js](https://img.shields.io/badge/Next.js-16.3.8-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19.2.0-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?style=for-the-badge&logo=tailwind-css)
![Strapi CMS](https://img.shields.io/badge/Strapi-Headless_CMS-4945ff?style=for-the-badge&logo=strapi)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-ff0055?style=for-the-badge&logo=framer)

> **School For Schools (SFS)** is an enterprise-grade digital education platform combining deep pedagogical expertise with modern artificial intelligence. The platform delivers **SchoolsOS** (an AI-powered School Operating System and ERP) and complete **Robotics, AI & STEM Lab Solutions** for modern K-12 schools, administrators, educators, students, and parents.

---

## 📋 Table of Contents

1. [Executive Summary & Core Products](#-executive-summary--core-products)
2. [Architecture & Technology Stack](#-architecture--technology-stack)
3. [Project Directory & File Structure](#-project-directory--file-structure)
4. [Application Routing & Navigation Flow](#-application-routing--navigation-flow)
5. [SchoolsOS Interactive Framework](#-schoolsos-interactive-framework)
6. [Data Flow & Strapi CMS Integration](#-data-flow--strapi-cms-integration)
7. [API Proxy Routes Reference](#-api-proxy-routes-reference)
8. [Getting Started & Local Setup](#-getting-started--local-setup)
9. [Environment Configuration Reference](#-environment-configuration-reference)
10. [Analytics, Performance & Security](#-analytics-performance--security)
11. [Naming Conventions & Coding Standards](#-naming-conventions--coding-standards)
12. [How to Extend the Codebase (Developer Guides)](#-how-to-extend-the-codebase-developer-guides)
13. [CI/CD & Deployment](#-cicd--deployment)
14. [Troubleshooting & Frequently Asked Questions](#-troubleshooting--frequently-asked-questions)

---

## 🌟 Executive Summary & Core Products

The School For Schools web platform is engineered with **Next.js 16 (App Router)** and **React 19** to offer blazing-fast performance, smooth micro-interactions, responsive layouts, and headless CMS content delivery.

### Key Offerings Represented on the Platform

1. **SchoolsOS (AI-Powered School ERP & Operating System)**
   - Unified administrative operating system covering admissions, fee collections, academic timetabling, attendance, examinations, and reporting.
   - Role-tailored dashboards for **School Leadership & Trustees**, **Principals & Administrators**, **Teachers**, **Students**, and **Parents**.
   - An interactive visual showcase (`/framework`) allowing prospective client schools to simulate workflows: Attendance Tracking, Course Progress, Circulars & Official Messaging, School Polls, and Teacher Diaries.

2. **Robotics, AI & STEM Education Labs**
   - End-to-end laboratory setups for schools: hardware kits, AI learning paths, stage-wise curricula (Foundational to Advanced), and ongoing teacher enablement.
   - Dedicated showcase page at `/robotics-ai-stem` featuring program stages, core pedagogical principles, interactive demos, and partnership forms.

3. **Gamified Scroll-to-Top Interaction**
   - Custom-built interactive ladder-climbing robot widget (`components/ScrollToTop`) using a high-performance 60 FPS animation loop driven by `requestAnimationFrame`.

---

## ⚡ Architecture & Technology Stack

| Layer | Technologies | Purpose |
| :--- | :--- | :--- |
| **Framework** | **Next.js 16.3.8** (Turbopack, App Router) | SSR, SSG, ISR caching, route handlers, dynamic bundling |
| **UI Library** | **React 19.2.0** | Modern React server/client components, hooks, concurrent rendering |
| **Styling** | **Tailwind CSS v4** + `@tailwindcss/postcss` | Utility-first CSS, CSS custom properties, responsive design tokens |
| **Typography** | **Google Fonts (Montserrat & Inter)** | Loaded via `next/font/google` with zero layout shift |
| **Animations & 3D** | **Framer Motion 12**, **Lottie**, **Three.js** (`@react-three/fiber`, `@react-three/drei`) | Scroll reveals, smooth transitions, interactive 3D & robot animations |
| **Forms & Charts** | **React Hook Form**, **Zod**, **Recharts** | Validated lead/contact forms and analytical visualizations |
| **Icons & Media** | **Lucide React**, **React Icons**, Next/Image | Scalable vector graphics, optimized WebP/AVIF media delivery |
| **UI Primitives** | **Radix UI** (shadcn/ui), **Embla Carousel**, **Sonner**, **Vaul** | Accessible dialogs, accordions, carousels, drawers, toasts, dropdowns |
| **CMS & Email** | **Strapi CMS (v4/v5)**, **Nodemailer** | Headless content management and SMTP contact-form delivery |
| **Build & Deploy** | **Turbopack**, **Node.js**, **PM2**, **Jenkins** | Fast incremental compilation and automated server deployment |

---

## 📂 Project Directory & File Structure

The project strictly follows the industry-standard Next.js App Router structure:

```
sfs-ui/
├── proxy.ts                          # Next.js 16 request proxy (redirects /framework?section=... to /SchoolsOS/*)
├── app/                              # Next.js 16 App Router (Pages, Layouts, API Handlers)
│   ├── layout.tsx                    # Root HTML layout (fonts, Strapi favicon, analytics, global shell)
│   ├── page.tsx                      # Root entry page (ISR 1h, renders V2 home)
│   ├── globals.css                   # Global styles & Tailwind CSS v4 design tokens
│   ├── sitemap.ts                    # Dynamic sitemap.xml generator
│   ├── robots.ts                     # Dynamic robots.txt generator
│   ├── SchoolsOS/                    # /SchoolsOS product landing page & dedicated module pages
│   │   ├── page.tsx                  # SchoolsOS ERP main presentation
│   │   ├── dashboard/                # /SchoolsOS/dashboard
│   │   ├── student-attendance/       # /SchoolsOS/student-attendance
│   │   ├── self-attendance/          # /SchoolsOS/self-attendance
│   │   ├── transport-bus-attendance/ # /SchoolsOS/transport-bus-attendance
│   │   ├── student-management/       # /SchoolsOS/student-management
│   │   ├── course-progress/          # /SchoolsOS/course-progress
│   │   ├── marks-entry-on-the-go/    # /SchoolsOS/marks-entry-on-the-go
│   │   ├── digital-report-cards/     # /SchoolsOS/digital-report-cards
│   │   ├── events-holidays/          # /SchoolsOS/events-holidays
│   │   ├── leave-management/         # /SchoolsOS/leave-management
│   │   ├── teacher-diary/            # /SchoolsOS/teacher-diary
│   │   ├── time-table/ & timetable/  # /SchoolsOS/time-table & /SchoolsOS/timetable
│   │   ├── circular-messages/        # /SchoolsOS/circular-messages
│   │   ├── poll/                     # /SchoolsOS/poll
│   │   └── profile-settings/         # /SchoolsOS/profile-settings (& profile-and-account-settings)
│   ├── framework/                    # /framework interactive product walkthrough
│   │   └── page.tsx                  # Tabbed interactive simulation of SchoolsOS modules
│   ├── blog/                         # /blog listing, [slug] articles & featured guides
│   ├── robotics-ai-stem/             # /robotics-ai-stem lab setup page (+ backup-robotics-ai-stem)
│   ├── course-progress/              # /course-progress standalone route
│   ├── about-us/                     # /about-us company background & vision
│   ├── our-leaders/                  # /our-leaders leadership team showcase
│   ├── contact/                      # /contact lead capture, Google Map, support
│   ├── resources/                    # /resources downloadable brochures & whitepapers
│   ├── thank-you/                    # /thank-you form confirmation page
│   ├── privacy-policy/               # /privacy-policy legal disclaimer & compliance
│   ├── terms-and-conditions/         # /terms-and-conditions user agreement
│   ├── delete-account/               # /delete-account compliance flow for mobile apps
│   ├── new-home/                     # Modern V2 home layout module
│   └── api/                          # 40 API Route Handlers (CMS proxies, contact SMTP, image-proxy)
│       ├── main-hero/                # Hero section proxy
│       ├── contact/                  # Rate-limited Nodemailer contact handler
│       ├── testimonials/             # Client testimonials proxy
│       ├── trusted-by/               # Partner school logos proxy
│       ├── image-proxy/              # Secure HTTPS image proxy (prevents Mixed Content)
│       └── ...                       # Additional Strapi content-type proxies
│
├── components/                       # Modular UI Components
│   ├── navbar.tsx                    # Responsive navigation bar with mobile drawer
│   ├── global-preloader.tsx          # Smooth initial page load transition wrapper
│   ├── deferred-analytics.tsx        # Deferred GTM & Meta Pixel loader
│   ├── main-hero.tsx                 # Hero component
│   ├── testimonials.tsx & trusted-by.tsx
│   ├── theme-provider.tsx            # Theme context wrapper
│   │
│   ├── ScrollToTop/ & scroll-to-top/ # Gamified Robot Ladder Climbing widget
│   │   ├── index.tsx                 # Animation state machine (idle, climb, fall, slide)
│   │   ├── ClimbingRobot.tsx         # Animated robot sprite with custom SVG frames
│   │   ├── LadderOverlay.tsx         # Responsive ladder overlay with rung animations
│   │   └── ScrollToTopButton.tsx     # Floating trigger button in bottom-right corner
│   │
│   ├── erp/                          # SchoolsOS ERP Components
│   │   ├── erp-content.tsx           # Assembles all ERP page sections
│   │   ├── erp-hero-section.tsx      # ERP headline & primary CTA
│   │   ├── erp-platform-in-action-section.tsx # Interactive screen previewer
│   │   ├── erp-who-its-for-section.tsx # Stakeholder views (Admin, Teacher, Student)
│   │   ├── erp-features-section.tsx  # Core modular capabilities
│   │   ├── erp-ai-chatbot-section.tsx# Sofisto AI Assistant introduction
│   │   ├── erp-adoption-stats-section.tsx # ERP adoption metrics
│   │   └── erp-get-demo-section.tsx  # Demo request lead form
│   │
│   ├── new-home/                     # Modern V2 Landing Page, Footer & SchoolsOS Framework Components
│   │   ├── main-hero.tsx             # Animated main hero banner
│   │   ├── footer.tsx                # Global footer with CMS links and detail views
│   │   ├── why-go-for-us-section.tsx # Key differentiators
│   │   ├── solutions-for-schools-section.tsx # Interactive solution tabs
│   │   ├── erp-works-section.tsx     # How SchoolsOS transforms school operations
│   │   ├── lab-designed-section.tsx  # Robotics lab teaser
│   │   ├── vouching-section.tsx      # Video / school principal testimonials
│   │   ├── team-showcase-section.tsx # Leadership preview
│   │   ├── comprehensive-framework.tsx # Master overview of SchoolsOS modules
│   │   └── *-framework.tsx           # Dedicated walkthroughs (attendance, diary, polls, report cards, etc.)
│   │
│   ├── blog/                         # Blog directory, search modal, AI ask widget & chapter renderers
│   ├── framework/                    # Client wrapper for /framework interactive tabs
│   │
│   ├── tech-lab-setup/               # Robotics, AI & STEM Components
│   │   ├── index.ts                  # Clean barrel export
│   │   ├── TechLabHero.tsx           # STEM Hero section with headline & badge
│   │   ├── CorePrinciples.tsx        # Foundational learning principles
│   │   ├── HowWeDoIt.tsx             # 4-stage implementation methodology
│   │   ├── ProgramStages.tsx         # Age-appropriate stages (Grades 1-12)
│   │   ├── RobotSection.tsx          # Physical robotics hardware showcase
│   │   ├── CurriculumDifferent.tsx   # Comparison against rote learning
│   │   └── PartnerWithUs.tsx         # Partnership CTA section
│   │
│   ├── contact/                      # Contact & Lead Acquisition Components
│   │   ├── index.ts                  # Clean barrel export
│   │   ├── ContactForm.tsx / contact-form.tsx
│   │   ├── CenteredContactForm.tsx / centered-contact-form.tsx
│   │   ├── MapSection.tsx / map-section.tsx
│   │   └── SupportSection.tsx / support-section.tsx
│   │
│   └── ui/                           # Base Accessible UI Primitives (shadcn/ui & Radix)
│       └── button.tsx, dialog.tsx, accordion.tsx, card.tsx, input.tsx, tabs.tsx...
│
├── hooks/                            # Custom React Hooks
│   ├── index.ts                      # Clean barrel export
│   ├── use-mobile.ts                 # Responsive screen breakpoint detector
│   ├── use-toast.ts                  # Toast notification management hook
│   └── use-scroll-to-top.ts          # Scroll position tracking & easing controller
│
├── lib/                              # Core Utility, Data & Integration Libraries
│   ├── strapi.ts                     # Centralized Strapi CMS client, retries, memory fallback & auth
│   ├── homepage-data.ts              # Server-side homepage Strapi loaders
│   ├── framework-server-data.ts      # Server-side SchoolsOS framework loaders
│   ├── framework-tabs.ts             # Framework tab configuration
│   ├── blog-data.ts                  # Blog data fetching & helpers
│   ├── strapi-rich-text.ts           # Rich-text parser utilities
│   ├── strapi-rich-text-renderer.tsx # Strapi rich-text React renderer
│   ├── highlight-heading.tsx         # Highlighted heading helper
│   └── utils.ts                      # `cn()` class merger and `ensureHttpsImageUrl()` proxy
│
├── types/                            # Central TypeScript Declarations & Interfaces
│   ├── index.ts                      # Shared types (Strapi, Nav, Testimonials, Form)
│   └── dotlottie.d.ts                # JSX definition for DotLottie web components
│
├── public/                           # Static Web Assets
│   ├── animations/                   # Lottie JSON / dotlottie animation files
│   ├── flappy-game/                  # Mini-game assets
│   ├── images/                       # SVG logos, banner vectors, UI icons
│   ├── Schoolos Section/             # UI screenshots for interactive walkthroughs
│   ├── favicon.ico                   # Platform favicon
│   └── metaimages/                   # Social media OpenGraph preview banners
│
├── scripts/                          # Utility & DevOps Scripts
│   ├── migrate-strapi.js             # Export/import utility to migrate Strapi data
│   └── README.md                     # Migration script documentation
│
├── .env.example                      # Runtime and migration environment template
├── Jenkinsfile                       # CI/CD automated deployment pipeline
├── next.config.mjs                   # Next.js build configuration (Turbopack, images, headers)
├── package.json                      # Dependencies and npm script definitions
└── tsconfig.json                     # Strict TypeScript compiler configuration
```

---

## 🧭 Application Routing & Navigation Flow

### Routing Architecture

| Route | Render Type | Primary Component | Key Purpose |
| :--- | :--- | :--- | :--- |
| `/` & `/new-home` | **Static / ISR (1h)** | `app/page.tsx`, `app/new-home/page.tsx` → `home-content.tsx` | Main platform landing page with V2 design |
| `/SchoolsOS` | **Static / ISR** | `app/SchoolsOS/page.tsx` → `components/erp/erp-content.tsx` | SchoolsOS ERP product presentation & demo request |
| `/SchoolsOS/<module>` | **ISR (60s)** | `app/SchoolsOS/*/page.tsx` → `components/new-home/*-framework.tsx` | Dedicated SEO routes for each SchoolsOS module (attendance, report cards, diary, polls, etc.) |
| `/framework` | **Server / Redirect** | `proxy.ts` & `app/framework/page.tsx` | Legacy `?section=` links redirect (`307`) to `/SchoolsOS/<module>`; interactive simulation |
| `/blog` & `/blog/[slug]` | **Dynamic (`force-dynamic`)** | `app/blog/page.tsx`, `app/blog/[slug]/page.tsx` | Always-fresh Strapi blog directory, chapter articles, FAQs & AI widget |
| `/robotics-ai-stem` | **Static / ISR** | `app/robotics-ai-stem/page.tsx` → `components/tech-lab-setup/*` | STEM & Robotics lab curriculum and partnerships |
| `/about-us` | **Static / ISR** | `app/about-us/page.tsx` | Company mission, vision, and institutional milestones |
| `/our-leaders` | **Static / ISR** | `app/our-leaders/page.tsx` | Leadership profiles, advisors, and educational experts |
| `/contact` | **Static / ISR** | `app/contact/page.tsx` → `components/contact/*` | Inquiries, partner requests, office location & map |
| `/resources` | **Static / ISR** | `app/resources/page.tsx` | Downloadable brochures, research papers, and case studies |
| `/thank-you` | **ISR (60s)** | `app/thank-you/page.tsx` | Lead submission confirmation page |
| `/privacy-policy` | **Static / ISR** | `app/privacy-policy/page.tsx` | Privacy policy and data protection compliance |
| `/terms-and-conditions` | **Static / ISR** | `app/terms-and-conditions/page.tsx` | Terms of service for platform users |
| `/delete-account` | **Static / ISR** | `app/delete-account/page.tsx` | Account deletion workflow required for app stores |
| `/sitemap.xml` | **Dynamic** | `app/sitemap.ts` | Search engine indexing XML |
| `/robots.txt` | **Dynamic** | `app/robots.ts` | Crawler crawl instructions & exclusions |

### User Journey Diagram

```mermaid
graph TD
    A[Visitor Lands on /] --> B{Explore Interest}
    B -->|Educational ERP| C[SchoolsOS /SchoolsOS]
    B -->|STEM & Robotics| D[Robotics & AI /robotics-ai-stem]
    B -->|Company Background| E[About & Leaders /about-us]
    
    C --> F[Interactive Simulation /framework]
    F -->|Tab: Attendance| F1[Student Attendance]
    F -->|Tab: Progress| F2[Course & Syllabus Progress]
    F -->|Tab: Circulars| F3[Circulars & Official Messages]
    F -->|Tab: Polls| F4[School Polls & Feedback]
    F -->|Tab: Diary| F5[Digital Teacher Diary]
    
    C --> G[Request Demo / Consultation]
    D --> G
    F --> G
    G --> H[Contact Page /contact or Modal Lead Capture]
```

---

## 🖥️ SchoolsOS Interactive Framework

The `/framework` and `/SchoolsOS/*` routes provide interactive product walkthroughs so school administrators, principals, and teachers can explore real-world SchoolsOS ERP modules before scheduling a live demo:

- **Dedicated Module Routes & Legacy Redirects (`proxy.ts`)**: Legacy `/framework?section=<module-name>` URLs automatically redirect (`307`) via `proxy.ts` to clean dedicated routes under `/SchoolsOS/`:
  - `/SchoolsOS/dashboard`: High-level operational overview summarizing school vitals.
  - `/SchoolsOS/student-attendance`, `/SchoolsOS/self-attendance`, `/SchoolsOS/transport-bus-attendance`: Morning roll calls, staff self-attendance, and bus tracking.
  - `/SchoolsOS/student-management`, `/SchoolsOS/leave-management`, `/SchoolsOS/time-table`: Student records, leave approvals, and scheduling.
  - `/SchoolsOS/course-progress`, `/SchoolsOS/marks-entry-on-the-go`, `/SchoolsOS/digital-report-cards`: Syllabus tracking, mobile marks entry, and report cards.
  - `/SchoolsOS/circular-messages`, `/SchoolsOS/poll`, `/SchoolsOS/teacher-diary`: Two-way circulars, school polls, and daily class diaries.
  - `/SchoolsOS/events-holidays`, `/SchoolsOS/profile-settings`: Academic calendar and profile/account settings.

---

## 🔄 Data Flow & Strapi CMS Integration

### Why Next.js API Routes (`app/api/*`) Act as Proxies

The frontend communicates with a headless Strapi instance (`https://strapi.schoolforschools.ai`). Rather than making client-side requests directly from browser components to Strapi, all requests route through Next.js server-side API handlers (`app/api/*`).

```mermaid
sequenceDiagram
    participant Browser as Client Browser (React 19)
    participant NextApi as Next.js API Proxy (/app/api/*)
    participant Strapi as Headless Strapi CMS (Production)

    Browser->>NextApi: GET /api/main-hero
    Note over NextApi: Caches response (revalidate: 300)<br/>Injects Bearer Token if needed
    NextApi->>Strapi: GET https://strapi.schoolforschools.ai/api/hero-section?populate=*
    Strapi-->>NextApi: 200 OK (JSON Payload)
    NextApi-->>Browser: 200 OK (Clean Normalized Data)
```

#### Major Advantages:
1. **Zero CORS Issues**: Browser requests stay same-origin (`/api/...`), and server-to-server calls to Strapi avoid browser CORS restrictions.
2. **Eliminates Mixed Content**: Even when running over HTTPS (such as via domain or ngrok tunnel), images and JSON endpoints are delivered securely over HTTPS without browser security blocks.
3. **Optimized Edge Caching**: API routes specify `{ next: { revalidate: 300 } }` or `{ next: { revalidate: 60 } }`, reducing load on the Strapi server.
4. **Resilient Fallbacks**: If Strapi returns 404 or undergoes maintenance, API proxies catch errors gracefully and return default fallback structures rather than crashing the UI.

### Centralized Helpers in `lib/strapi.ts`

- `getStrapiUrl(endpoint)`: Constructs normalized endpoints without double slashes.
- `getStrapiHeaders()`: Automatically injects authorization bearer tokens from environment variables.
- `fetchStrapi<T>(endpoint, options)`: Wrapper around `fetch` with built-in 404 and error handling.
- `getStrapiMediaUrl(path)`: Formats relative media paths (`/uploads/...`) into absolute URLs.

### Image Optimization & HTTPS Proxy in `lib/utils.ts`

- `ensureHttpsImageUrl(url)`: Inspects image URLs; if running on HTTPS and the URL is HTTP, it dynamically proxies it via `/api/image-proxy?url=...` to ensure zero Mixed Content warnings.

---

## 🔌 API Proxy Routes Reference

The project includes 40 route handlers inside `app/api/`. The table below lists selected examples; consult `app/api/` for the complete and current route list. Some page data is fetched directly from server components or client components rather than through these handlers, so this is not a complete map of all Strapi access.

| API Route | Strapi Target Endpoint / Action | Primary Consumer |
| :--- | :--- | :--- |
| `/api/main-hero` | `/api/hero-section` | `components/new-home/main-hero.tsx` |
| `/api/whysfs` | `/api/whyschoolforschools` + `/api/fixed-cards` | `components/new-home/why-go-for-us-section.tsx` |
| `/api/testimonials` | `/api/testimonials` | `components/testimonials.tsx`, `components/new-home/testimonials.tsx` |
| `/api/trusted-by` | `/api/trusted-by-text*` + `/api/trusted-schools` | `components/trusted-by.tsx` |
| `/api/footer` | `/api/footers` (consolidated) | `components/new-home/footer.tsx` |
| `/api/navbar` | `/api/navbar` | `components/navbar.tsx` |
| `/api/logo` | `/api/logo` | `components/navbar.tsx` |
| `/api/fav-icons` | `/api/fav-icons` | `app/layout.tsx` |
| `/api/erp-hero-section` | `/api/Erp-hero-section` | `components/erp/erp-hero-section.tsx` |
| `/api/who-its-for` | `/api/who-its-for-section` | `components/erp/erp-who-its-for-section.tsx` |
| `/api/key-features-section` | `/api/key-features-section` | `components/erp/erp-features-section.tsx` |
| `/api/what-you-gain` | `/api/what-you-gain-section` | `components/erp/erp-what-you-gain-section.tsx` |
| `/api/robotics-ai-stem-hero-section` | `/api/robotics-ai-stem-hero-section` | `components/tech-lab-setup/TechLabHero.tsx` |
| `/api/how-we-do-it` | `/api/how-we-do-it` | `components/tech-lab-setup/HowWeDoIt.tsx` |
| `/api/core-principles-section` | `/api/core-principles-section` | `components/tech-lab-setup/CorePrinciples.tsx` |
| `/api/blog-intros`, `/api/blog-faqs`, `/api/blog-screens` | Blog CMS endpoints | `components/blog/*` |
| `/api/contact` | Rate-limited Nodemailer SMTP handler (5 req/min per IP) | `components/contact/*`, demo forms |
| `/api/image-proxy` | Server-side image streaming proxy | `lib/utils.ts` (`ensureHttpsImageUrl`) |

**Additional `app/api/` Route Groups (40 total):**
- **Homepage / General**: `/api/why-go-for-us`, `/api/solutions-for-schools`, `/api/labs-designed-for-the-future`, `/api/vouching-for-us`, `/api/here-for-you`, `/api/footer-schools-os-operations-and-guides`
- **SchoolsOS / ERP**: `/api/focus-button-section`, `/api/manages-it-all`, `/api/meet-sofisto`, `/api/sfs-erp-works-for-everyone`, `/api/teachers-focus-section`, `/api/traditional-erp-vs-school`, `/api/upgrade-sfs-erp-section`
- **Robotics, AI & STEM**: `/api/robotics-ai-stem-card`, `/api/robotics-ai-stem-curriculum-different`, `/api/robotics-ai-stem-gentle-learning-curve-section`, `/api/robotics-ai-stem-meaningful-learning`, `/api/robotics-ai-stem-partner-with-us`, `/api/robotics-ai-stem-request-demo`, `/api/robotics-ai-stem-what-to-expect-section`

---

## 🚀 Getting Started & Local Setup

### Prerequisites
- **Node.js**: Node 22 is used by the Jenkins deployment pipeline; use Node 22 locally for parity.
- **Package Manager**: npm (the repository includes `package-lock.json`).
- **Next.js 16 Note**: As noted in [AGENTS.md](AGENTS.md), this project runs Next.js 16 (e.g., `proxy.ts` instead of `middleware.ts`, async route `params`). Check `node_modules/next/dist/docs/` if you hit Next.js API changes.

### Step 1: Clone & Install Dependencies
```bash
# Primary GitHub repository (active branch: dev-frontend)
git clone https://github.com/Tech4Biz-Solutions-Pvt-Ltd/SFS-UI.git
cd SFS-UI

# Or internal Git mirror used by Jenkins CI/CD (branch: deployment/dev)
# git clone https://git.tech4biz.wiki/Tech4Biz-Services/sfs-ui.git && cd sfs-ui

npm install
```

### Step 2: Configure Environment Variables
Copy the documented `.env.example` file to `.env.local`:
```bash
cp .env.example .env.local
```

Open `.env.local` and configure the values required by the features you use:
```env
NEXT_PUBLIC_STRAPI_BASE_URL=https://strapi.schoolforschools.ai
NEW_STRAPI_URL=https://strapi.schoolforschools.ai
NEW_STRAPI_API_TOKEN=your-token-if-needed
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=your-smtp-user
SMTP_PASS=your-smtp-password-or-app-password
SMTP_TO_EMAIL=recipient@example.com
```

The SMTP settings are required for successful contact-form email delivery. Keep credentials in the deployment environment or an ignored `.env.local`; never commit them. `NEW_STRAPI_API_TOKEN` is server-side configuration despite its name and should not be given a `NEXT_PUBLIC_` prefix.

### Step 3: Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application with hot reloading.

### Step 4: Validate, Lint & Build for Production
To check TypeScript types and ESLint rules:
```bash
npm run type-check
npm run lint
```

To create an optimized production build and start the server:
```bash
npm run build
npm run start
```

### Available NPM Scripts

| Command | Script | Purpose |
| :--- | :--- | :--- |
| `npm run dev` | `next dev` | Start local development server on `http://localhost:3000` |
| `npm run build` | `next build` | Create production build |
| `npm run start` | `next start` | Serve production build |
| `npm run lint` | `eslint .` | Run ESLint checks across the codebase |
| `npm run type-check` | `tsc --noEmit` | Run strict TypeScript type checking |
| `npm run migrate:export` | `node scripts/migrate-strapi.js export` | Export content from source Strapi server |
| `npm run migrate:import` | `node scripts/migrate-strapi.js import` | Import exported content to destination Strapi server |
| `npm run migrate` | `node scripts/migrate-strapi.js migrate` | Run full Strapi export + import migration |

---

## ⚙️ Environment Configuration Reference

| Variable Name | Required? | Default / Example Value | Description |
| :--- | :---: | :--- | :--- |
| `NEXT_PUBLIC_STRAPI_BASE_URL` | **Yes** | `https://strapi.schoolforschools.ai` | Primary base URL for Strapi CMS API and media assets. |
| `NEW_STRAPI_URL` | Feature-dependent | Strapi URL | Used by selected legacy API handlers and migration scripts; the shared Strapi client uses `NEXT_PUBLIC_STRAPI_BASE_URL`. |
| `NEW_STRAPI_API_TOKEN` | Feature-dependent | Empty | Server-side Strapi bearer token used by the shared client and migration scripts. Supply it when the configured endpoints require authentication. |
| `OLD_STRAPI_URL` | Migration template | Source Strapi URL | Defined in `.env.example`; note that `scripts/migrate-strapi.js` currently reads `NEXT_PUBLIC_STRAPI_BASE_URL` as the source and `NEW_STRAPI_URL` as the destination. |
| `SMTP_HOST` | Contact email | `smtp.gmail.com` | SMTP server hostname. |
| `SMTP_PORT` | Contact email | `465` | SMTP server port. |
| `SMTP_SECURE` | Contact email | `true` | Whether to use a secure SMTP connection. |
| `SMTP_USER` | Contact email | `info@schoolforschools.ai` | SMTP account username. |
| `SMTP_PASS` | Contact email | Set privately | SMTP password or provider app password. Required for email delivery. |
| `SMTP_TO_EMAIL` | Contact email | `info@schoolforschools.ai` | Recipient for contact submissions. |
| `VERCEL` | Optional | Platform-provided | Set to `1` on Vercel to render `<Analytics />` in `app/layout.tsx`. |

> **Note:** Use `.env.example` as the complete environment template (there is also a legacy `env.example` file in the root).

---

## 📊 Analytics, Performance & Security

- **Deferred Third-Party Analytics** ([components/deferred-analytics.tsx](components/deferred-analytics.tsx), [app/layout.tsx](app/layout.tsx)):
  - **Google Tag Manager** (`GTM-NMM7Q8NJ`), **Google Ads** (`AW-18424548582`), **GA4** (`G-DYD3SQ8J5W`), and **Meta Pixel** (`2588193741649765`) are deferred until the first user interaction (`pointerdown`, `touchstart`, `keydown`, `scroll`) or a `15s` fallback timer so tracking scripts stay off the critical rendering path.
  - `<noscript>` fallbacks are embedded in `app/layout.tsx`, and `@vercel/analytics` loads conditionally when `VERCEL === "1"`.
- **Image, Bundle & Cache Optimization** ([next.config.mjs](next.config.mjs)):
  - Next/Image outputs `image/avif` and `image/webp` with `minimumCacheTTL: 31536000` (1 year) and `remotePatterns` scoped to Strapi `/uploads/**`.
  - `optimizePackageImports` tree-shakes icons, Framer Motion, Radix UI, Recharts, and form packages; custom webpack `splitChunks` isolates `framer-motion`, `@radix-ui`, and `recharts`/`d3-*` into dedicated cacheable chunks.
  - Response headers apply immutable 1-year caching to `/images/*` and `/animations/*`, `stale-while-revalidate` caching to `/` and `/new-home`, and security headers (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`).
- **Contact Form Protection** ([app/api/contact/route.ts](app/api/contact/route.ts)):
  - Uses an in-memory sliding-window IP rate limiter (max **5 submissions per minute** per IP) before dispatching emails via Nodemailer.

---

## 📏 Naming Conventions & Coding Standards

To ensure maximum maintainability, future developers must adhere to the following standards:

### 1. File & Directory Naming
- **Routes & Pages**: Kebab-case directory names inside `app/` (e.g., `app/about-us/page.tsx`, `app/robotics-ai-stem/page.tsx`).
- **Components**: Kebab-case for component filenames (e.g., `erp-features-section.tsx`, `contact-form.tsx`, `navbar.tsx`).
- **Barrel Exports**: Use `index.ts` files inside feature folders (`components/contact/index.ts`, `components/tech-lab-setup/index.ts`, `hooks/index.ts`) for clean external imports.
- **Custom Hooks**: Prefixed with `use-` in kebab-case (e.g., `hooks/use-scroll-to-top.ts`, `hooks/use-mobile.ts`).
- **Types**: Shared types live in `types/index.ts` or `types/*.d.ts`.

### 2. React Components
- Use **PascalCase** for React component functions (`export default function ErpFeaturesSection()`).
- Mark Client Components explicitly with `"use client"` at the very top line when using state, effects, or browser events.
- Keep components focused and modular: extract repetitive UI cards into separate helper components.

### 3. Styling Standards
- Use **Tailwind CSS v4** utility classes.
- Brand colors:
  - Primary Orange: `#F48120` (highlights, CTAs, interactive badges)
  - Secondary / Text Dark: `#333333` / `#353535`
  - Subtle Backgrounds: `#FAFAF9` / `#FFFDF9`
- Combine conditional classes using `cn()` from `@/lib/utils`.

---

## 🛠️ How to Extend the Codebase (Developer Guides)

### A. Adding a New Section to the Landing Page

1. Create the component inside `components/new-home/your-new-section.tsx`:
   ```tsx
   "use client"

   export default function YourNewSection() {
     return (
       <section className="w-full py-16 px-4 bg-white">
         <div className="max-w-7xl mx-auto">
           <h2 className="text-3xl font-bold text-[#333333]">Section Title</h2>
         </div>
       </section>
     )
   }
   ```
2. Import it into `app/new-home/components/home-content.tsx` using `next/dynamic` for lazy loading:
   ```tsx
   const YourNewSection = dynamic(() => import("@/components/new-home/your-new-section"))
   ```
3. Add `<YourNewSection />` into the JSX hierarchy in `HomeContent()`.

### B. Adding a New Strapi-Backed API Route

1. Create the route folder: `app/api/your-feature/route.ts`:
   ```ts
   import { NextResponse } from 'next/server'
   import { fetchStrapi } from '@/lib/strapi'

   export async function GET() {
     try {
       const json = await fetchStrapi('/api/your-endpoint?populate=*', {
         next: { revalidate: 300 }, // Cache for 5 minutes
       })
       return NextResponse.json(json?.data ?? {})
     } catch (error) {
       console.warn('Failed to fetch your-feature data:', error)
       return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 })
     }
   }
   ```
2. Consume it in your client component with `fetch('/api/your-feature')`.

---

## 🚢 CI/CD & Deployment

### Automated Deployment via Jenkins (`Jenkinsfile`)

The repository includes a production-ready declarative `Jenkinsfile` for automated builds and deployment to the production server (`160.187.167.213`):

1. **Host Verification**: Fixes SSH host keys automatically.
2. **Git Sync**: Pulls the deployment branch (`deployment/dev`).
3. **Dependency Installation**: Runs `npm install` cleanly.
4. **Next.js Production Compilation**: Runs `npm run build` with Turbopack.
5. **Process Management**: Restarts the PM2 service under the name `sfs-ui`.
6. **Health Verification**: Performs an automated HTTP health check (`curl http://localhost:3000`).
7. **Email Notifications**: Dispatches build success/failure summaries with Git commit metadata.

### Deployment on Vercel
The repository includes a Jenkins deployment pipeline. Vercel compatibility should be confirmed against the current environment variables and route behavior before adopting it:
1. Connect the Git repository to Vercel.
2. Ensure framework preset is **Next.js**.
3. Add the required runtime variables documented above in Vercel Project Settings.
4. Deploy!

---

## ❓ Troubleshooting & Frequently Asked Questions

### 1. CMS Endpoint Not Found or Transient 502/503
**Issue**: Strapi CMS has not yet created/published a content type, or Strapi is restarting.  
**Resolution**: [lib/strapi.ts](lib/strapi.ts) includes automatic retries for `502`/`503` responses, graceful `{ data: null }` fallbacks for `404`s, and an in-memory cache so pages render cleanly instead of crashing. Once published in the Strapi Admin Panel, the content populates upon next revalidation.

### 2. Mixed Content Warnings on Images (HTTP vs HTTPS)
**Issue**: Browser blocks HTTP images when the site is viewed over HTTPS.  
**Resolution**: Always wrap Strapi image URLs with `ensureHttpsImageUrl(url)` from `@/lib/utils`. This routes the image through the server-side Next.js `/api/image-proxy` endpoint.

### 3. Turbopack Root Warning
**Issue**: Next.js detects an external lockfile higher up in parent directories.  
**Resolution**: Fixed in `next.config.mjs` via `turbopack: { root: __dirname }`.

### 4. Clearing Cached Next.js Data Locally
If CMS updates do not appear immediately in local development:
```bash
rm -rf .next
npm run dev
```

---

## 📄 License & Maintainers

- **Owner**: School For Schools (SFS) / Tech4Biz Solutions Pvt Ltd
- **Frontend Lead**: Tech4Biz Engineering Team
- **Internal Wiki & Docs**: `DESIGN_PRINCIPLES.md`, `PERFORMANCE_ROOT_CAUSE_REPORT.md`, `MEDIA_GUIDELINES.md`, `scripts/README.md`

*Built with excellence for modern education.*
