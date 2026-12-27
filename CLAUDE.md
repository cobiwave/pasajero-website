# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Next.js version warning

This project runs **Next.js 16.4 / React 19.3**, which has breaking changes relative to older training data. Before writing Next.js code, read the relevant guide in `node_modules/next/dist/docs/` (`01-app/` covers the App Router) and heed deprecation notices. `next.config.ts` enables `cacheComponents`, `partialPrefetching` and `experimental.agentFeedback`, so check the docs for how those change data fetching, caching and prefetching before adding server-side logic. Typed route helpers such as `LayoutProps<"/">` are global types that Next generates; they are not imported.

## Commands

Use pnpm (pinned via `packageManager`):

- `pnpm dev`: dev server at http://localhost:3000
- `pnpm build`: production build (also type-checks)
- `pnpm start`: serve the production build
- `pnpm payload generate:types`: regenerate `payload-types.ts` after changing a collection
- `pnpm payload migrate:create <name>`: create the production migration for a schema change; commit it
- `pnpm run ci`: run pending migrations, then build (the Vercel build command)
- `pnpm lint`: ESLint (flat config: `eslint-config-next` core-web-vitals + typescript)

There is no test framework yet.

## Commits

Commit messages must follow [Conventional Commits](https://www.conventionalcommits.org): `type(scope)?: subject`, e.g. `feat(hero): add social links`. Allowed types come from `@commitlint/config-conventional`: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore` and `revert`.

- A `commit-msg` hook runs `commitlint` (configured in `commitlint.config.mjs`) and rejects non-conforming messages. Don't bypass it with `--no-verify`. Fix the message instead.
- `simple-git-hooks` installs the hook through the `prepare` script on `pnpm install`. The hook command lives in the `simple-git-hooks` field of `package.json`. After changing it, run `pnpm exec simple-git-hooks` to reinstall.
- pnpm warns that `simple-git-hooks` build scripts were ignored. This is expected. Don't run `pnpm approve-builds`.
- To check a message without committing: `echo "feat: subject" | pnpm exec commitlint`.

## Architecture

This is a portfolio site ("PASAJERO STUDIO") built on the App Router. The site's routes live in `app/(frontend)/` and Payload's admin and API in `app/(payload)/`, each with its own root layout (there is no `app/layout.tsx`): the home page (`/`, a staggered grid of looping video previews that link to YouTube), `/estudio` (services and pricing page), `/entrevistas` (the PASAJERO interview series: one `Showcase` per episode, without testimonial, through `Works` with an h1, from Payload) and `/archivo` (a photo archive grid with click-to-zoom). The whole site is in Spanish (`lang="es"` on `<html>`). Styling is plain CSS: global tokens in `app/globals.css`, plus CSS Modules per component in `app/_components/`. There is no Tailwind. The `@/*` path alias maps to the repo root.

### File organization

- **All components live flat in `app/_components/`**, one `Name.tsx` + `Name.module.css` per component, even if only one route uses them today, so any page can reuse them. Don't create per-route `_components` folders or one folder per component.
- **Route folders hold only routing files.** For example, `app/(frontend)/estudio/page.tsx` is a Server Component that exports `metadata`, keeps the page's static content in typed arrays at the top, and composes the sections.
- **Shared non-UI code** lives in `app/_lib/`, for example `motion.ts`.
- **`Section.module.css`** is shared by several components rather than owned by one. It holds the section rhythm (`padding-block` of half `--space-section`) and the h2 + lead header styles. Combine it with the component's own module.

### CSS conventions (`app/globals.css`)

- **`1rem = 10px`**: `html { font-size: 62.5% }`, so `1.6rem` is 16px.
- **Breakpoints use `em`**, because media queries ignore the html font-size: `48em` = 768px (tablet), `75em` = 1200px (desktop). Write them mobile-first with range syntax: `@media (width >= 48em)`.
- **Design tokens** are CSS custom properties on `:root` and are redefined at each breakpoint: grid (`--grid-columns` 4/8/12, `--grid-gutter`, `--grid-margin`, `--grid-max-width`), spacing (`--space-section`), type scale (`--fs-*`, `--lh-*`) and colors (`--color-*`). Use these tokens instead of hard-coding values.
- Modules use native CSS nesting, including `@media` nested inside a selector.

### Grid system

- `.container` is the page-level 4/8/12-column grid. Every page block (for example `ServicesIntro`) is a `.container` and combines it with its module class using `clsx`: `className={clsx("container", styles.intro)}`. Use `clsx` (not template strings) whenever an element has more than one class or conditional classes.
- `.subgrid` is a nested group that inherits the parent's column tracks (`grid-template-columns: subgrid`) and spans the full width by default.
- Both global classes are wrapped in `:where()`, which gives them zero specificity, so any CSS Module rule overrides them regardless of stylesheet order.
- Row subgrids (`grid-template-rows: subgrid`) are applied per component and need an explicit `grid-row: span N`. Without it, the children collapse onto a single row track and overlap.
- Children place themselves with `grid-column` per breakpoint. Column counts differ per breakpoint, so spans like `1 / span 6` only make sense inside the matching media query.

### Site header

`app/_components/SiteHeader.tsx` is rendered once in `app/(frontend)/layout.tsx`, so every page gets it: the PASAJERO wordmark on the far left (links home) and the main nav centered. It is full-bleed (`max-width: none`) and sticky (`top: 0`) with a transparent background, so it must stay a direct child of `<body>`. Like the video captions, its text is white with `mix-blend-mode: difference`, applied on `.header` itself because sticky + z-index make it a stacking context; the modal menu lives in the top layer and escapes the blend. `html` has `scroll-padding-top: var(--header-height)` so anchors and focused elements don't land under it. Below 48em the nav is replaced by a "Menú" button that opens a full-screen modal `<dialog>` (no animation; Escape and "Cerrar" close it, links close it on click). Add a page to the nav by adding it to the `navLinks` array, and only once the route exists; both navs read from it. Its height is the `--header-height` token (6.4rem at every breakpoint), which the menu's top bar reuses so the wordmark doesn't move when the menu opens, and which the photo archive's zoom stage keeps clear of.

### Home video grid

`app/_components/VideoGrid.tsx` takes a typed `videos` array, which `app/(frontend)/page.tsx` gets from Payload through `getVideos()` (`title`, `youtubeId`, optional `src` of a muted .mp4 loop (without it only the poster shows), optional `poster`, optional `captionSize`: `"large"` (default, `--fs-heading`) or `"small"` (`--fs-lead`)). The placement pattern lives in `VideoGrid.module.css` as a cycle of 4 `nth-child` rules per breakpoint; on desktop each item's `grid-row` is computed from a `--cycle` index set inline. Each caption has a scrubbed scroll parallax (GSAP tweens the `--caption-shift` custom property that the caption's `translate` reads), so it slides from below the video to inside it, straddling the bottom edge at the midpoint. Captions use `mix-blend-mode: difference`, so nothing between them and the page (`.item`, `.link`) may create a stacking context: no transform, opacity, filter or z-index, which also rules out GSAP reveals on those elements. `LoopVideo` plays a clip only while it is on screen and the user has no reduced-motion preference.

### Payload CMS

Payload manages the home video grid and the episodes on `/entrevistas`. `/estudio` keeps its content in code, with previews under `public/videos/`. The admin is at `/admin`.

- **Config:** `payload.config.ts` (alias `@payload-config`), with the collections in `collections/`: `Videos` (`orderable`: drag the rows to set the grid order), `Episodes` (the interviews, sorted by their unique `number`, newest first; the poster is required and the preview clip optional), `Media` (preview clips and posters) and `Users`. Read access is the default (logged-in only); the site reads through the Local API, which skips it.
- **Environment:** `DATABASE_URL` (Neon Postgres), `PAYLOAD_SECRET` and `BLOB_READ_WRITE_TOKEN` (Vercel Blob), in `.env.local`. The build reads the database, so CI and Vercel need them too. Without the Blob token, uploads go to `media/` on disk (git-ignored).
- **Per environment:** each one has its own Neon branch, and production has its own Blob store:

  | Environment         | Neon branch | Blob store            |
  | ------------------- | ----------- | --------------------- |
  | Local and GitHub CI | `dev`       | shared test store     |
  | Vercel Preview      | `preview`   | shared test store     |
  | Vercel Production   | `main`      | `pasajero-production` |

  Local and Preview share a store, so deleting or replacing a file in one can break the other. In Vercel Production, `BLOB_READ_WRITE_TOKEN` is a manual copy of `BLOB_PRODUCTION_READ_WRITE_TOKEN` (the name the store connection created, which the code does not read): if that token changes, update the copy and redeploy. Without it, the files from Payload fail with a 403.

- **Reading:** `getVideos()` in `app/_lib/videos.ts` and `getEpisodes()` in `app/_lib/episodes.ts` are `"use cache"` functions tagged `VIDEOS_TAG` and `EPISODES_TAG`. The `revalidate(...tags)` hook in `collections/revalidate.ts` revalidates them on every change: `Videos` and `Episodes` their own tag, `Media` both. Scripts that write through the Local API must pass `context: { skipRevalidate: true }`, because `revalidateTag` throws outside Next. Create that object anew for each call: the storage plugin writes a flag on it, and a shared one makes later uploads be skipped silently.
- **Schema changes:** `pnpm dev` pushes the schema to the Neon `dev` branch automatically. Never run `payload migrate` against that database. Production (`main` branch) and Preview (`preview` branch) only change through `migrations/`.
- **Generated files:** don't edit `app/(payload)/`, `migrations/` or `payload-types.ts` by hand; ESLint and Prettier ignore them. The one exception is `export const instant = false` in the admin `page.tsx`, which opts the admin out of Next's instant navigation checks; keep it if you copy the template again. After adding a plugin or a custom admin component, run `pnpm payload generate:importmap`.

### Photo archive

The photos live in the `archivo` folder of Cloudinary, not in the repo. `getArchiveImages()` in `app/_lib/archive-images.ts` (server-only) lists them with the Search API, using `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY` and `CLOUDINARY_API_SECRET` from `.env.local`. It is a `"use cache"` function with `cacheLife("days")` and the `archivo` tag (`ARCHIVE_TAG`), so `/archivo` is prerendered and refreshes at least daily. `app/api/cloudinary/route.ts` is the webhook Cloudinary calls on every change (upload, delete, rename/move, metadata): it checks the `X-Cld-Signature` (hex SHA-1 or SHA-256 of raw body + `X-Cld-Timestamp` + API secret, at most 2 hours old) and calls `revalidateTag(ARCHIVE_TAG, "max")`, so the next visit serves the old list while it fetches the new one. The account uses the legacy "fixed" folder mode, so the search filters on `folder`, not `asset_folder`. It sorts the photos by a hash of their id (a shuffle that stays stable), rotates landscape photos 90° with Cloudinary's `a_90` so every photo is upright in the 2:3 crop, reads `alt` from the photo's `alt` contextual metadata (falling back to "Foto de archivo N"), and fetches a 16 px copy of each as a base64 `blurDataURL`. `app/_components/ImageArchive.tsx` takes that `images` array (`src` delivery URL, `alt`, `width`, `height`, `blurDataURL`) and renders them with `next/image` and `cloudinaryLoader` (`app/_lib/cloudinary-loader.ts`), which asks Cloudinary for each srcset width (`c_limit,w_N,q_auto,f_auto`) instead of Next's optimizer, cropped to 2:3: 2 per row on mobile and tablet, 4 on desktop, with the header's side margin. Clicking a photo zooms it: the page dims to half through a fixed `.overlay`, scrolling stops (the same `html { overflow: hidden }` + Lenis `autoToggle` as the mobile menu) and, after `ZOOM_DELAY`, GSAP transforms the photo's button to the center of `.stage`, a fixed box laid out in CSS with the tokens (clear of the header). On tablet and desktop a landscape photo (`landscape` in the array, `data-orientation="landscape"` on its `<li>`) also rotates -90° during the zoom, undoing `a_90` so it shows horizontal, and back on close; on mobile it stays upright. Any click anywhere, or Escape, sends it back after the same delay; the listeners sit on the document. The state is written directly as `data-zoom` (`"open"` / `"closing"`) on the `<li>` and the section, not React state; the CSS reads it for stacking (overlay z 1, zoomed item z 2-3, header z 10 above both), cursors (`zoom-in` / `zoom-out`) and the scroll lock. The reveal animates the `<img>` and the zoom its button, so the two never fight. `sizes` targets the zoomed size, because the zoom scales the same `<img>`.

### Dev-only grid overlay

`app/_components/GridOverlay.tsx` is loaded in `app/(frontend)/layout.tsx` by `GridOverlayLoader`, a Client Component that uses `next/dynamic` (calling it from the layout itself logs errors in dev), only when `NODE_ENV === "development"`, so it is stripped from production bundles. Press **`g`** in the browser to toggle it. Its state is stored as a `data-grid-overlay` attribute on `<html>` and persisted in localStorage. The overlay renders a real `.container`, so it always matches the grid tokens. If the breakpoints or column counts change, update the `nth-child` rules and labels in `GridOverlay.module.css` too.

### Motion (GSAP)

Animations use `gsap` and `@gsap/react`. All GSAP access goes through `app/_lib/motion.ts`, which registers `useGSAP`, `ScrollTrigger` and `SplitText` once and re-exports `gsap`. Import from there, not from `gsap` directly. GSAP skills are installed under `.agents/skills/` (locked in `skills-lock.json`), so load the matching `gsap-*` skill before writing animation code.

- **Tokens:** `motion` holds the shared `duration`, `ease`, fade-up distance `y` and `stagger.words` / `stagger.items`. Use them so every section moves the same way.
- **`useMotion(scopeRef, { full, reduced? })`** wraps `useGSAP` and `gsap.matchMedia()`. `full` runs under `prefers-reduced-motion: no-preference`, and the optional `reduced` runs under `reduce`. Tweens are reverted on unmount and whenever the OS setting changes. Components that call it must be `"use client"`.
- **`revealTimeline(trigger?)`** returns a timeline with the shared defaults. With a `trigger`, it plays once when the trigger reaches `top 75%` of the viewport. Without one it plays immediately, as in `SiteHeader`.
- **`splitWords(el)`** applies `SplitText` with masked words for a "rise from below" reveal (animate `split.words` with `yPercent: motion.maskOffset`). The masks get the global `.split-word-mask` class from `globals.css`, which pads them so glyph overhangs aren't clipped.
- **`childrenOf(el)`** returns an element's children as an array, for staggering list items.
- **Smooth scroll (Lenis):** `app/_components/SmoothScroll.tsx` is rendered once in `app/(frontend)/layout.tsx` as `<ReactLenis root>`, so it drives the window scroll directly with no wrapper divs, and `position: sticky` keeps working. Its options live in `smoothScroll` in `motion.ts`: the wheel glides on the shared expo.out curve over `motion.duration`, touch stays native (keep it that way: on iOS, Lenis-driven touch scrolling (`syncTouch`) runs at ~60 Hz and feels rougher than the native 120 Hz momentum), and the options also turn on `anchors`, `autoToggle` (pauses while `<html>` is `overflow: hidden`, as with the open menu) and `stopInertiaOnNavigate`. Lenis runs on `gsap.ticker` and calls `ScrollTrigger.update` on every scroll. Lenis honors reduced motion itself. To scroll from code, call `useLenis()` from `lenis/react`, not `window.scrollTo`. If an element must scroll natively inside the page (a modal or a list with `overflow: auto`), give it `data-lenis-prevent`.
- **Flash prevention:** put `data-reveal` on the scope element. `globals.css` hides `[data-reveal]` with `visibility: hidden`, and `useMotion` reveals the scope (`autoAlpha: 1`) after the `from()` tweens have set their start state. A `<noscript>` style in `app/(frontend)/layout.tsx` keeps these sections visible when JS is off.

### Fonts

Neue Haas Display is self-hosted with `next/font/local` in `app/fonts/neue-haas-display.ts` and exposed as `--font-neue-haas-display` on `<html>`, which feeds `--font-sans`. The weights in the `.ttf` files are shifted, so they are remapped to standard CSS weights: Roman = 400, Medium = 500, and Thin sits at 250.
