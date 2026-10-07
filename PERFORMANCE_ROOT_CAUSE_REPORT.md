# School For Schools - Performance Root-Cause Report

**Report date:** 6 October 2026  
**Reviewed input:** [SFS PageSpeed Insights.pdf](doc/SFS%20PageSpeed%20Insights.pdf), source code in this repository, and a read-only check of the deployed site and Strapi responses.

## 1. Executive conclusion

The low mobile performance score is **not caused by one isolated Strapi failure**. It is a combined issue, but the main cause is in the frontend loading strategy:

1. The homepage places a full-screen preloader over the real page and waits for unrelated network requests before removing it.
2. The first visible hero is a client-fetched autoplay video. It has no poster, no fixed aspect ratio, and the deployed file is approximately **36.7 MB**.
3. Most homepage sections are client components that fetch their content after hydration, which creates many requests, loading states, and layout changes.
4. The page sends large media directly from the Strapi origin. The hero video response is served with `Cache-Control: max-age=0`, so the asset is not strongly browser-cached or delivered through an obvious CDN layer.

The available evidence therefore supports this classification:

| Area | Assessment | Why |
|---|---|---|
| Frontend code and loading architecture | **Primary cause** | Preloader, client-side hero discovery, missing media dimensions, many client fetches, and dynamic loading states directly affect LCP and CLS. |
| Media assets and Strapi media delivery | **Major contributing cause** | The hero video is 37,666,621 bytes and is used at the top of the page. Images/GIFs are also relatively heavy. |
| Strapi API response time | **Contributing, but not proven to be the primary bottleneck** | Sample API responses were generally about 54-315 ms from the review environment. Deep populate queries and uncached requests still create avoidable work. |
| Next.js/HTML web server | **Probably not the primary cause** | The deployed homepage was prerendered, had a cache HIT, and returned in about 111 ms in the sample check. |
| Third-party scripts | **Secondary** | Google Analytics is deferred, but the site still has JavaScript/main-thread work and unused JS reported by Lighthouse. |

In plain terms for the project manager: **the website is serving too much too early, and it is waiting for client-side work before presenting stable content. Strapi is involved mainly because it supplies the large media and because the frontend calls it repeatedly, but the root problem is the overall delivery design rather than the CMS alone.**

## 2. PageSpeed evidence

The supplied report was generated on 3 October 2026 for the homepage origin.

### Real-user field data

- Core Web Vitals assessment: **Failed**.
- LCP: **2.7 s** - slightly above the usual good range.
- INP: **140 ms** - comparatively healthy.
- CLS: **1.75** - severely high and the clearest field-data failure.
- FCP: **1.2 s**.
- TTFB: **0.5 s**.
- The field data represents the latest 28-day period across many Chrome users, devices, and network conditions.

### Lighthouse mobile lab run

- Performance score: **48**.
- FCP: **1.4 s**.
- LCP: **6.2 s** - poor on an emulated Moto G Power with slow 4G.
- Total Blocking Time: **70 ms** - not the main failure in this particular run.
- CLS: **2.017** - severely high.
- Speed Index: **5.3 s**.
- Total network payload: **12,314 KiB**.
- Main-thread work: **2.5 s**.
- Long tasks: **7**.

### Reported opportunities

- Render-blocking requests: estimated **910 ms**.
- Improve image delivery: estimated **591 KiB**.
- Reduce unused JavaScript: estimated **176 KiB**.
- Use efficient cache lifetimes: estimated **72 KiB**.
- Legacy JavaScript: estimated **13 KiB**.

The field and lab numbers are not contradictory. Field data is a 28-day real-user aggregate; Lighthouse is one controlled mobile simulation. Both agree on the important point: **layout stability is very poor**, and the controlled mobile run exposes a much worse LCP when bandwidth and CPU are limited.

## 3. Root cause analysis

### A. Global preloader delays the real page

`components/global-preloader.tsx` starts with `loading = true`, displays a fixed full-screen white layer, and waits for three requests:

- an Our Leaders Strapi request;
- an About Us Strapi request;
- `/api/logo`.

Those requests are unrelated to the homepage content currently being displayed. After they settle, the code waits another 300 ms, starts a fade, and removes the overlay after a further 600 ms. This creates a minimum post-request delay of approximately 900 ms before the overlay is fully removed.

This is a code-level performance issue because the browser may have downloaded and rendered some page content, but the user is still presented with a loading screen. It can also distort LCP by making the preloader logo or the delayed hero compete to become the largest contentful element.

**Evidence:** `components/global-preloader.tsx:6-47`, especially `Promise.allSettled` at lines 26-30 and the delayed removal at lines 35-40.

### B. The LCP candidate is a client-fetched 36.7 MB video

`components/new-home/main-hero.tsx` does not know the hero media URL at server render time. It first runs `fetch('/api/main-hero')` in `useEffect`, then inserts the video source after the response arrives.

The video element:

- uses `autoPlay` and `loop`;
- has no `poster` image;
- has no explicit `width`, `height`, or aspect-ratio reservation;
- is created/re-created using `key={videoUrl}`;
- receives its source only after client-side data fetching.

The deployed Strapi record identifies the file as `Homepage Video V9.mp4`. The response size is **37,666,621 bytes**, approximately **36.7 MB**, and the response includes `Cache-Control: max-age=0`.

This explains both major lab symptoms:

- **LCP 6.2 s:** the most important visual element is discovered late and is expensive to download/decode on slow mobile.
- **CLS 2.017:** the video container has no stable intrinsic dimensions before the media metadata is available, so the page can change height as the video becomes measurable.

This is partly a frontend decision and partly a media-hosting/asset-optimization issue. Even if Strapi responded instantly, a 36.7 MB hero video is still too expensive as the first critical asset for mobile.

**Evidence:** `components/new-home/main-hero.tsx:8-66`; live Strapi hero metadata and media headers checked during this review.

### C. The homepage starts many client-side data requests

The current homepage renders nine data-driven sections. The sections generally fetch their data inside `useEffect`, after the page has hydrated:

- hero;
- Why Go For Us;
- Solutions For Schools;
- ERP Works;
- Labs Designed;
- Vouching;
- Team Showcase;
- Get a Demo form;
- Footer.

The navbar also performs a separate uncached request. The global preloader starts three more requests, including two unrelated direct Strapi requests. The result is a request-heavy initial load and multiple sections that first render a skeleton, empty state, or nothing and then change after the CMS responses arrive.

This is not necessarily a large TTFB problem for the initial HTML, but it is a browser execution, network scheduling, and layout-stability problem. It also makes performance more sensitive to Strapi latency, mobile packet loss, and the distance between the user and the CMS server.

**Evidence:** `app/new-home/components/home-content.tsx:20-30`, `components/navbar.tsx:37-46`, and the `useEffect` fetches in `components/new-home/*.tsx`.

### D. Some caching choices cause avoidable origin work

The homepage uses several different caching policies:

- `app/api/navbar/route.ts` is explicitly `force-dynamic`, uses `cache: 'no-store'`, and returns `Cache-Control: no-store`.
- `app/api/main-hero/route.ts` fetches Strapi with `next: { revalidate: 0 }`, even though the returned API response advertises a public cache lifetime.
- Several other routes use five-minute revalidation, which is better, but the browser still has to make the client-side request before the section can display real content.
- `getFaviconData()` is called from both `generateMetadata()` and `RootLayout()`. Next may deduplicate some identical fetches, but the code has duplicate fetch intent and should be simplified.
- The layout preloads `/images/banner vector.svg`, which belongs to a later section rather than the first hero. This can compete for early bandwidth with the actual LCP asset.

The issue is therefore not that “Strapi is slow” in isolation. The application is choosing to query the CMS at runtime for content that could be rendered and cached as part of the page.

### E. Image and animation payload is too large for a mobile-first page

The repository contains multiple large GIF/SVG/PNG/JPEG assets, including several multi-megabyte illustrations and animations. Lighthouse independently reports 591 KiB of potential image-delivery savings and a 12.3 MiB captured network payload.

Some use of `next/image` and responsive `sizes` is present, which is positive. However, the overall media strategy is inconsistent:

- some external images are deliberately marked `unoptimized`;
- some Strapi media is used as direct remote URLs;
- animated GIF/SVG assets are used for visual sections instead of lighter responsive stills or modern video/image formats;
- below-the-fold content is still represented by client components and can add JavaScript and media work to the initial page lifecycle.

The exact 591 KiB savings should be confirmed from the detailed Lighthouse waterfall, but the code and repository asset inventory support the audit finding.

### F. JavaScript and hydration contribute, but are not the first failure

The PageSpeed report shows 2.5 seconds of main-thread work, seven long tasks, 176 KiB of unused JavaScript, and a 48 performance score. The homepage contains many client components, Framer Motion animations, carousels, auto-rotating tabs, dynamic imports, and interactive forms.

The `dynamic()` imports in `home-content.tsx` help split code, but they are not a complete solution because the components are still rendered/hydrated as part of the page. The code should move non-interactive content to Server Components or defer below-the-fold interactive sections until they are near the viewport.

This is a secondary-to-major contributor to the lab score, but the report's TBT of 70 ms and field INP of 140 ms show that JavaScript blocking is not the single dominant failure. The hero media and layout shifts should be fixed first.

### G. Browser errors and security findings need a separate cleanup pass

The report says browser errors were logged but does not show the individual console messages in the supplied export. The source contains fallback HTTP origins such as `http://160.187.167.213`, direct Strapi calls, and multiple error paths that log failed requests. These are candidates for the console errors or mixed-content failures, but they must be confirmed in Chrome DevTools.

The report also flags CSP, HSTS, COOP, and Trusted Types opportunities. These are important security hardening items, but they are not the principal explanation for the low Performance score.

## 4. Is it code, Strapi, or server?

### Code-level responsibility

The following are directly fixable in the Next.js/React code and are the highest-confidence causes:

- full-screen preloader blocks the page;
- unrelated prefetches run on every page;
- hero URL is discovered only after hydration;
- video has no poster or reserved dimensions;
- many sections fetch and render after mount;
- skeleton/empty states can be replaced by content and shift the layout;
- critical and below-the-fold resources are not prioritized consistently;
- too much interactive/animated code is included in the initial page lifecycle.

### Strapi/content responsibility

Strapi is contributing in two ways:

- it stores and serves a very large hero video without an image-first mobile fallback;
- the frontend uses multiple populated API queries and makes some of them uncached.

The sample Strapi API timings do not prove a database outage or severe CMS slowness. The hero endpoint was approximately 315 ms in the sample check; other preloader calls were approximately 54-134 ms. These values can still become slower for real users, but they are not enough by themselves to explain a 6.2-second LCP.

### Server/infrastructure responsibility

The public homepage HTML response was observed as prerendered and cache-hit, with an approximately 111 ms total response time in the sample check. That argues against the Next.js HTML server being the primary cause of the reported mobile score.

The media origin is a different matter: the 36.7 MB video is served by the Strapi host with `max-age=0` and no visible CDN caching. Media delivery, compression, geographic distance, and connection concurrency should therefore be treated as infrastructure concerns even though the trigger is the frontend's choice to load that video immediately.

## 5. Recommended remediation order

### P0 - highest impact

1. Remove the global blocking preloader from the homepage, or convert it to a non-blocking visual enhancement that never waits for unrelated API calls.
2. Replace the initial hero video with a responsive poster image. Load the video only after the poster/LCP has rendered, on Wi-Fi/desktop or after user interaction where appropriate.
3. If video must remain, create a mobile-sized encode, add a poster, set a fixed aspect ratio, provide `preload="metadata"` or defer loading, and serve it from a CDN with byte-range support and a long immutable cache policy.
4. Reserve dimensions/aspect ratios for every above-the-fold image, video, and dynamically populated block.

### P1 - architecture and payload

1. Fetch homepage CMS data in Server Components or one cached aggregate homepage endpoint, then render stable HTML on the server.
2. Remove the preloader's unrelated Our Leaders/About Us requests.
3. Replace `no-store`/`revalidate: 0` where content does not need per-request freshness.
4. Lazy-load below-the-fold interactive sections and heavy media using viewport intersection, not merely dynamic imports.
5. Convert oversized GIFs and images to responsive AVIF/WebP/MP4/WebM variants; publish explicit mobile and desktop media renditions in Strapi.
6. Remove the early preload for the below-the-fold banner unless measurement proves it is needed.

### P2 - quality and verification

1. Capture the individual browser console errors and fix failed requests, HTTP fallbacks, and any mixed-content issues.
2. Run a bundle analysis and reduce Framer Motion/carousel/client-component hydration where it is not needed.
3. Complete the accessibility and security fixes reported by PageSpeed.
4. Re-run Lighthouse three times on mobile and desktop, then compare with field data after the new deployment has accumulated real-user samples.

## 6. Acceptance targets

For the homepage, the practical targets should be:

- mobile lab LCP at or below 2.5 seconds;
- CLS at or below 0.1;
- INP at or below 200 ms;
- no full-screen blocking preloader on the critical path;
- no 36.7 MB video download before the first meaningful paint;
- stable hero height before media loads;
- substantially smaller initial transfer than the reported 12.3 MiB;
- cached, compressed, responsive media served through an edge/CDN path;
- no browser console errors during a clean mobile run.

## 7. Final answer for the project manager

> The low performance is primarily a frontend delivery and media-optimization issue, not a single Strapi outage. The homepage blocks the user behind a preloader, discovers the hero video only after hydration, and then attempts to load a roughly 36.7 MB video as the first visual asset without a poster or reserved dimensions. Several other sections also fetch Strapi content after the page loads, creating extra network work and layout changes. Strapi contributes through the large media file, deep/uncached requests, and weak media caching, but the public HTML server is already prerendered and responds quickly in our sample. The first remediation should therefore be code and media architecture: remove the blocking preloader, render a stable poster/hero server-side, defer or heavily optimize video, reserve layout space, and consolidate/cache CMS data. Server/CDN improvements should be applied to the media origin in parallel.

