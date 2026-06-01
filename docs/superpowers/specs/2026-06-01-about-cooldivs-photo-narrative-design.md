# About Page — "Photo-Narrative" Redesign (cooldivs)

**Date:** 2026-06-01
**Status:** draft for review
**Scope:** Re-skin the public `/about` page from the current "Editorial Dossier" layout to the kentcdodds.com/about **photo-narrative visual**, prototyped in `cooldivs/src/app/App.tsx`.

Builds on / supersedes the *visual layer* of:

- `docs/superpowers/specs/2026-06-01-about-editorial-dossier-design.md` (current `/about` — dossier grid + sticky index)
- `docs/superpowers/specs/2026-05-31-positioning-ia-redesign-design.md` (CMS positioning fields)

This spec changes the **visual + section structure** of `/about` only. It keeps the page CMS-driven via `SiteSettings`, reuses the existing accessible motion components (`Reveal`, `Parallax`) and the existing CMS data, and adds the minimum new pieces the cooldivs look needs. It does **not** touch the home page, `/blog`, `/notes`, `/projects`, or `/contact`.

## Goal

Give `/about` the warm, image-led, "float-on-hover" narrative feel of kentcdodds.com/about (as prototyped in `cooldivs/`) while keeping the professional → personal reading order, the existing design tokens, and the CMS-driven content model. The reader scans a portrait hero, a full-bleed banner, a personal story, the values/principles the author works by, selected work, and an "outside work" human layer — every block lifting gently on hover.

## Reference prototype

`cooldivs/src/app/App.tsx` is a single-file Vite/React demo (hardcoded Unsplash images, English placeholder copy, gray + orange `#e85d04` palette, `max-w-4xl`). It is the **visual reference only** — we port its *structure and interactions*, not its palette, copy, or hardcoded data. Sections in the prototype: `Nav`, `Hero`, `Banner`, `StorySplit`, `ValuesSplit`, `TalksFull`. Signature interaction: `FloatCard` — `translateY(-8px)` + soft shadow on hover.

## Decisions (locked during brainstorming)

| # | Topic | Decision |
|---|-------|----------|
| 1 | Section mapping | **Adapt cooldivs sections to existing content.** Reuse current CMS data; add only what the new sections require. |
| 2 | "Talks" block | **Repurpose as "Selected work"** — same two-image-card visual, filled with featured projects + recent writing. No real Talks/Speaking section. |
| 3 | Data source | **CMS-driven** via `SiteSettings`; reuse existing getters, add new fields only where cooldivs needs them; sensible fallbacks. |
| 4 | Dossier extras | **Fold into cooldivs sections.** Strengths/Not-for-me → beneath Values; Outside work → its own cooldivs split; Looking-for → one line under hero CTAs. **Drop the sticky "On this page" index.** |
| 5 | Implementation strategy | **Hybrid.** Reuse `Reveal`, `Parallax`, portrait/data wiring, `StrengthsAntiBio`; add `FloatCard`, `Banner`, `StorySplit`, `ValuesSplit`, `SelectedWork`. |
| 6 | Palette | cooldivs *structure*, **existing site tokens** (green `--site-accent`, not orange). |
| 7 | Motion | Keep accessible `Reveal` (scroll) + `Parallax`; add `FloatCard` hover-lift. All honor `prefers-reduced-motion`. **No new dependency.** |

## Goals / Non-goals

**Goals**
- Port the cooldivs photo-narrative layout: portrait hero, full-bleed banner, story split, values split, selected-work card row, outside-work split.
- Keep the professional → personal reading order.
- Keep the page CMS-driven; add ≤4 new optional `SiteSettings` fields.
- Add the signature hover-lift (`FloatCard`) interaction.
- Re-skin within existing design tokens; every block self-hides when its data is empty.
- Preserve accessibility: keyboard, reduced-motion, alt text, semantic headings.

**Non-goals**
- No changes to home / `/blog` / `/notes` / `/projects` / `/contact`.
- No new content collections; reuse `SiteSettings`, `Projects`, `Posts`.
- No real "Talks/Speaking" data model.
- No real bio/values copy authored in code — CMS structure + fallbacks only.
- No scroll-spy / active-section nav (the sticky index is removed entirely).
- No new animation/runtime dependency.
- The `cooldivs/` prototype directory is reference only; it is **not** wired into the build and is not modified.

## Page structure (top → bottom)

```
┌────────────────────────────────────────────────────────────┐
│ SiteHeader (existing, unchanged)                            │
├────────────────────────────────────────────────────────────┤
│ HERO  — FloatCard, parallax portrait                        │
│   [text left]                              [portrait right]  │
│   eyebrow "About" · Hi, I'm {name}                          │
│   {headline}                                                │
│   [focusAreas chips] · Now · {currentFocus}                 │
│   [ View projects ] [ Contact ]                             │
│   {lookingFor} (one optional line)                          │
├────────────────────────────────────────────────────────────┤
│ BANNER — full-bleed, image + dark overlay (FloatCard)       │
│         {bannerEyebrow} / {bannerHeading}                   │
│         (gradient fallback when no bannerImage)             │
├──────────────┬─────────────────────────────────────────────┤
│ STORY SPLIT  │  vertical rotated label · bio/bioLong text   │
│ (label left) │  + "Read more" optional · {storyImage} photo │
│              │  (FloatCards; photo card hidden if no image) │
├──────────────┴─────────────────────────────────────────────┤
│ VALUES SPLIT                                                 │
│   [value cards from howIWork]            [photo right]       │
│   ── Strengths / Not-for-me contrast strip (folded) ──      │
├────────────────────────────────────────────────────────────┤
│ SELECTED WORK — two image-led cards (FloatCard)             │
│   [project/post coverImage]   [project/post coverImage]     │
│   eyebrow(type) · title · "See all →"                       │
├────────────────────────────────────────────────────────────┤
│ OUTSIDE WORK — cooldivs split on --accent-soft surface     │
│   label · {personal.body} · {personal.photos}              │
├────────────────────────────────────────────────────────────┤
│ CONTACT — SocialLinks (existing)                            │
└────────────────────────────────────────────────────────────┘
```

Section order encodes professional → personal. Each block is independently hidden when its backing data is empty (see per-section rules).

## Content model (`SiteSettings`)

**Reused (no change):** `name`, `headline`, `bio`, `bioLong`, `currentFocus`, `lookingFor`, `focusAreas[]`, `howIWork[] {point, competency}`, `strengths[] {text}`, `notForMe[] {text}`, `portrait`, `personal {heading, body, photos[]}`, `socialLinks[]`. Featured projects via `getFeaturedProjects` (already `depth: 2`, so `coverImage` is a populated `Media`).

**Post cover images — known gap, must fix.** `getRecentPublishedPostsForFeed` queries with `depth: 0` (`lib/posts.ts`), so each post's `coverImage` is a plain string ID and `getMediaUrl` returns `null` — every post card would *always* fall back to the gradient cover, defeating the "image-led" intent. The plan **must** add a small dedicated getter, `getRecentPostsForCards(limit = 2)`, identical to the feed query but with `depth: 1` (enough to populate the `coverImage` upload relation into a `Media` object). `SelectedWork` post items use this getter; the gradient cover then becomes a true edge case (post genuinely has no `coverImage`), not the default.

**New fields (all optional, added to `globals/SiteSettings.ts` + getters in `lib/site-settings.ts`):**

| Field | Type | Purpose | Fallback |
|-------|------|---------|----------|
| `bannerImage` | `upload` → `media` | Full-bleed banner background | none → accent gradient band |
| `bannerEyebrow` | `text` | Small label above banner heading | `"Get to know"` |
| `bannerHeading` | `text` | Banner headline | `"Meet {name}"` |
| `storyImage` | `upload` → `media` | Photo in the Story split | none → photo sub-card omitted |

Static (component-level, not CMS) strings with no new field: the Story vertical label (`"My story"`) and the Values heading (`"What I value"` / `"Values I work by"`). These are layout chrome, not author content.

## Section mapping (cooldivs → site)

| cooldivs section | site section | data source |
|---|---|---|
| `Nav` | (existing `SiteHeader`) | unchanged — not re-implemented |
| `Hero` | `AboutHero` (restyled) | `name`, `headline`, `portrait`, `focusAreas`, `currentFocus`; CTAs to `/projects`, `/contact`; `lookingFor` line |
| `Banner` | `AboutBanner` (new) | `bannerImage`, `bannerEyebrow`, `bannerHeading` |
| `StorySplit` | `StorySplit` (new) | `bioLong ?? bio`, `storyImage` |
| `ValuesSplit` | `ValuesSplit` (new) | `howIWork[]` (cards) + `StrengthsAntiBio` (folded) + `personal.photos[0]` (photo, if present) |
| `TalksFull` | `SelectedWork` (new) | featured `projects` (`getFeaturedProjects`, depth 2) + recent `posts` (`getRecentPostsForCards`, depth 1) → `{title, coverImage, href, kind}` |
| — | `OutsideWork` (restyled) | `personal {heading, body, photos}` |
| — | `SocialLinks` (existing) | `socialLinks[]` |

## Components & boundaries

All under `components/about/`. Each is a focused, independently testable unit.

### `FloatCard` (new, client)
- **Does:** wraps children, lifts them on hover (`translateY(-8px)` + soft shadow) via a `data-` attribute toggled with a small `useHover`-style state.
- **Interface:** `({ children, className?, as?, lift? }: { children; className?; as?: "div" | "li" | "article"; lift?: number })`. `lift` defaults to 8 (px); the full-bleed `AboutBanner` passes a smaller value (e.g. `3`) since an 8px lift on a 100vw band looks off.
- **Depends on:** nothing beyond React; `prefers-reduced-motion` → renders static (no transform). **Deliberate divergence from the prototype:** `cooldivs`'s `FloatCard` sets `transform`/`boxShadow` via inline JS `style`, which cannot be guarded by a media query. Here the transform/shadow live in CSS (`.about-float`) and JS only toggles a state attribute, so the `@media (prefers-reduced-motion: reduce)` rule reliably suppresses all movement.
- **Reuse:** every card/section that should lift wraps in `FloatCard`.

### `AboutHero` (modified)
- **Does:** renders eyebrow + name + headline + chips + Now pill + CTAs (text column) and the parallax portrait (image column), wrapped in `FloatCard`. Adds optional one-line `lookingFor`.
- **Interface:** add `lookingFor: string | null` to existing props (`name`, `headline`, `portrait`, `focusAreas`, `currentFocus`).
- **Depends on:** `Parallax`, `MediaImage`, `FloatCard`.
- **Change vs today:** layout reflows to cooldivs hero (eyebrow + two-column text/photo); portrait becomes a rounded rectangle (not circle) per reference; keeps fallback `/photo_author.png`.

### `AboutBanner` (new)
- **Does:** full-bleed band; `bannerImage` (or gradient fallback) under a dark overlay; centered eyebrow + heading. Wrapped in `FloatCard`.
- **Interface:** `({ image, eyebrow, heading }: { image: Media | null; eyebrow: string; heading: string })`.
- **Depends on:** `MediaImage`, `FloatCard`. Always renders (gradient fallback guarantees a visible band); never the page's only content.

### `StorySplit` (new)
- **Does:** left vertical rotated label; right column = bio text card + optional photo card. Each card a `FloatCard`.
- **Interface:** `({ label, body, image }: { label: string; body: string; image: Media | null })`.
- **Depends on:** `MediaImage`, `FloatCard`. Returns `null` when `body` is empty. Photo card omitted when `image` is null.

### `ValuesSplit` (new)
- **Does:** heading + value cards from `howIWork` (point → card title, competency → micro-label) on the left; optional photo on the right; the `StrengthsAntiBio` contrast strip folded beneath the cards.
- **Interface:** `({ heading, items, strengths, notForMe, image }: { heading: string; items: {point; competency?}[]; strengths: string[]; notForMe: string[]; image: Media | null })`.
- **Depends on:** `FloatCard`, `MediaImage`, existing `StrengthsAntiBio`. Returns `null` when `items`, `strengths`, and `notForMe` are all empty. Each value card is a `FloatCard`.
- **Heading hierarchy:** `StrengthsAntiBio` renders its own `<h2 class="about-section-title">`. To keep headings sequential, `ValuesSplit`'s own heading must sit at the same/parent level so the order reads `ValuesSplit heading → Strengths h2` without skipping a level.

### `SelectedWork` (new)
- **Does:** section heading + "See all" link + a row of up to two image-led cards. Each card: `coverImage` (or gradient fallback header) + kind eyebrow (`"Project"` / `"Writing"`) + title, linking to the item. `FloatCard` per card.
- **Interface:** `({ items }: { items: { title; href; coverImage: Media | null; kind: "project" | "post" }[] })`.
- **Selection rule (in `page.tsx`):** take up to 2 items — prefer 1 featured project + 1 recent post when both exist; otherwise fill from whichever is available. Returns `null` when no items.
- **Depends on:** `MediaImage`, `FloatCard`, `Link`.

### `OutsideWork` (modified)
- **Does:** restyled to a cooldivs split on an `--accent-soft` surface (label + body + photos), keeping the existing parallax on the first photo.
- **Interface:** unchanged (`heading`, `body`, `photos`).
- **Change vs today:** wrap content/photos in `FloatCard`; apply the split layout + accent-soft surface.

### Removed
- `OnThisPage` usage removed from `page.tsx` (component file may remain for now; flag as dead code, do not delete unless unused elsewhere).
- `HowIWork` and `SelectedList` standalone components: their data is now rendered inside `ValuesSplit` / `SelectedWork`. Remove their usage from `page.tsx`; flag the now-unused component files as orphaned (mention, don't delete pre-existing files unless they are exclusively about-page and clearly dead).

## `page.tsx` data flow

`AboutPage` (server component) stays the orchestrator:

1. `Promise.all([getSiteSettings(), getFeaturedProjects(2), getRecentPostsForCards(2)])`. **Intentional change from current code:** today the page fetches `getFeaturedProjects(4)` + `getRecentPublishedPostsForFeed(4)`; the new card row needs ≤2 items and post covers must resolve, so the limits drop to `2` and posts switch to the new depth-1 `getRecentPostsForCards`.
2. Derive via existing getters: `name`, `headline`, `portrait`, `focusAreas`, `currentFocus`, `howIWork`, `strengths`, `notForMe`, `lookingFor`, `personal`. Reuse the **single** existing derived `bio = getBioLong(...) ?? getSiteBio(...)` (as today, `page.tsx:66`) for `StorySplit` — do not re-derive.
3. Derive via new getters: `bannerImage`, `bannerEyebrow` (getter applies the `"Get to know"` fallback), `bannerHeading` (getter applies the `Meet {name}` fallback), `storyImage`. Fallback logic lives **only** in the getters, never duplicated in components.
4. Build `selectedWork` items (≤2, project+post preference rule) with `coverImage` resolved.
5. Render sections in order, each wrapped in `Reveal` (except hero, which keeps the existing `[data-page]` enter animation). Remove the `about-grid` / `OnThisPage` two-column wrapper.

The page container drops the dossier two-column grid; sections stack full-width inside `site-main`, with `AboutBanner` allowed to break out full-bleed.

## Motion

- **`FloatCard` hover-lift** — new signature interaction. CSS transition on `.about-float`; JS toggles a hover state. Reduced-motion: the transform is suppressed (`@media (prefers-reduced-motion: reduce)` zeroes the transform/transition), so no movement.
- **`Reveal` (existing)** — wraps each below-the-fold section; IntersectionObserver fades/scales in. Reduced-motion no-op (already implemented).
- **`Parallax` (existing)** — hero portrait + first outside-work photo. Reduced-motion no-op (already implemented).
- **No new dependency.**

## Styling

- Port cooldivs *structure* using existing tokens: `--site-accent` (green) replaces `#e85d04`; warm `--surface`/background; `--gold` for the "Now" pill (unchanged); `--accent-soft` for the Outside-work surface; `--radius`, `--shadow`, `--line`, `--site-muted`, `--site-foreground`, `--font-mono` reused.
- New CSS under the `about-*` namespace in `app/globals.css`, in the existing `@layer components` style. New classes (illustrative): `.about-float`, `.about-eyebrow`, `.about-banner`, `.about-banner-overlay`, `.about-story`, `.about-story-label`, `.about-values`, `.about-value-card`, `.about-selected-grid`, `.about-selected-card`, `.about-selected-cover`.
- **Refactor existing CSS:** repurpose `.about-hero*`, `.about-now`, `.about-chips`, `.about-howiwork*`, `.about-contrast*`, `.about-outside*`, `.about-reveal`. **Remove** orphaned rules once the index/grid go: `.about-grid`, `.about-index*`, `.about-section*`/`.about-selected-row`/`.about-selected-viewall` that no longer have markup. Removal must be verified against the final markup (no dangling selectors, no missing classes).
- **Responsive:** `Hero`, `StorySplit`, `ValuesSplit`, `SelectedWork`, `OutsideWork` collapse to single column under ~768px; banner height shrinks; the Story vertical label is hidden below the split breakpoint. Cards go full-width when stacked.

## Edge cases & empty states

- **No portrait:** hero falls back to `/photo_author.png` (existing behavior).
- **No `bannerImage`:** banner renders an accent-gradient band; eyebrow/heading still show (with fallbacks). Banner is never the sole content.
- **No `bioLong`/`bio`:** `StorySplit` returns `null` (section omitted).
- **No `storyImage`:** story photo card omitted; text card spans the column.
- **No `howIWork` and no strengths/notForMe:** `ValuesSplit` returns `null`.
- **No `personal.photos`:** Values photo and Outside-work photos omitted; layouts reflow.
- **0 or 1 selected items:** `SelectedWork` renders what exists (single card spans / centers); `null` when none.
- **Missing `coverImage` on a project/post:** card uses a gradient cover header with the title; no broken image.
- **Reduced motion:** no hover-lift, no reveal, no parallax; full content visible.
- **Long titles / long focusAreas:** chips wrap; card titles clamp to 2 lines via existing line-clamp utility or CSS.

## Testing & verification

- **Build/lint:** `pnpm build` and `pnpm lint` pass; no unused imports/vars left by the change.
- **Type check:** new getters typed against `SiteSettings`/`Media`; `payload-types.ts` regenerated if the collection schema changes (`pnpm generate:types` or project equivalent).
- **Manual / Playwright (existing `tests/`):**
  - `/about` renders all sections with seeded CMS data.
  - Each section hides when its data is empty (toggle fields / fixtures).
  - Banner shows gradient fallback when `bannerImage` is unset.
  - Selected-work cards link to the correct `/projects/{slug}` and `/blog/{slug}`.
  - `prefers-reduced-motion: reduce` → no transforms; content visible.
  - Mobile (<768px) single-column layout; vertical label hidden.
- **Accessibility:** headings are sequential; images have alt text; CTAs/links keyboard-focusable; hover-only affordances are non-essential (info is also present without hover).

## Rollout / risk

- Behind the existing branch `aboutredesign`; no flag needed (single page).
- Reversible: the change is confined to `app/(site)/about/page.tsx`, `components/about/*`, `app/globals.css` (`about-*`), `globals/SiteSettings.ts`, `lib/site-settings.ts`.
- Risk: CSS refactor leaving dangling selectors → mitigated by the verification step grepping removed classes against markup.
- Risk: schema change requires regenerating `payload-types.ts` → called out as an explicit plan step.

## Out of scope (explicit)

- Authoring real banner/story/values copy.
- Migrating or seeding production CMS data.
- Any change to the `cooldivs/` prototype (reference only).
- Speaking/Talks as a real content type.
