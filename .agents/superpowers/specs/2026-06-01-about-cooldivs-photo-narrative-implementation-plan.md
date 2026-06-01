# About Page "Photo-Narrative" Redesign — Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Re-skin `/about` from the "Editorial Dossier" layout to the kentcdodds.com/about photo-narrative visual (prototyped in `cooldivs/`), staying CMS-driven and within the existing design tokens.

**Architecture:** Server component `app/(site)/about/page.tsx` orchestrates data from `SiteSettings` + collections and renders stacked sections (Hero · Banner · Story · Values · Selected work · Outside work · Contact). New presentational components live in `components/about/`. A new client `FloatCard` adds the hover-lift; existing `Reveal`/`Parallax` are reused for accessible scroll/parallax motion. New CSS lives under the `about-*` namespace in `app/globals.css`.

**Tech Stack:** Next.js 16 (App Router, React 19), Payload CMS 3 (MongoDB), TypeScript, CSS in `app/globals.css`, Playwright e2e. Package manager: **pnpm**.

**Spec:** `docs/superpowers/specs/2026-06-01-about-cooldivs-photo-narrative-design.md`

---

## ⚠️ Project-specific conventions (read before starting)

1. **No unit-test runner exists.** The repo has only Playwright e2e (`pnpm test:e2e`, dir `tests/e2e/`). Adding a unit runner is **out of scope** (YAGNI; spec says no new deps). Per-task verification is therefore: **typecheck** (`pnpm exec tsc --noEmit`), **lint** (`pnpm lint`), **build** (`pnpm build`), and **e2e** at the end. "Write the failing test first" is applied at the e2e level (Chunk 5), not per component.
2. **Commits are performed by the repository owner.** The executing agent MUST NOT run `git add/commit/push`. Each `Commit checkpoint` below is a stop point: stage nothing, summarize what changed, and let the user commit. (If the user explicitly authorizes the agent to commit, follow the message shown.)
3. **e2e needs a running stack.** Playwright boots `pnpm dev` (port 3000) and hits a real MongoDB with seeded data (`pnpm seed`). Ensure `.env` is set and `pnpm seed` has run before Chunk 5.
4. **Reference only:** `cooldivs/` is a visual reference and is never imported or modified.
5. **`MediaImage` returns `null` when the media has no URL** — every image slot needs a parent-level fallback (gradient/omit); never assume it renders.

---

## File Structure

**Create:**
- `components/about/float-card.tsx` — hover-lift primitive (client).
- `components/about/about-banner.tsx` — full-bleed banner band.
- `components/about/story-split.tsx` — vertical label + bio text + optional photo.
- `components/about/values-split.tsx` — value cards (from `howIWork`) + photo + folded Strengths/Not-for-me.
- `components/about/selected-work.tsx` — two image-led cards (projects + posts).

**Modify:**
- `globals/SiteSettings.ts` — add 4 optional fields.
- `payload-types.ts` — regenerated (do not hand-edit).
- `lib/site-settings.ts` — add getters for the 4 new fields.
- `lib/posts.ts` — add `getRecentPostsForCards` (depth 1).
- `components/about/about-hero.tsx` — restyle to cooldivs hero + `lookingFor` line + `FloatCard`.
- `components/about/outside-work.tsx` — restyle to a cooldivs split + `FloatCard`.
- `app/(site)/about/page.tsx` — new section order; drop dossier grid + `OnThisPage`.
- `app/globals.css` — add `about-*` rules; refactor/remove orphaned ones.
- `tests/e2e/public-pages.spec.ts` — update the `.about-grid` assertion (line ~97).

**Becomes unused (flag, do not delete unless confirmed about-only & dead):**
- `components/about/on-this-page.tsx`, `components/about/how-i-work.tsx`, `components/about/selected-list.tsx`.

---

## Chunk 1: Data foundation (CMS fields + getters)

### Task 1.1: Add new `SiteSettings` fields

**Files:** Modify `globals/SiteSettings.ts`

- [ ] **Step 1: Add the four optional fields.** Insert directly after the existing `portrait` field block (before `bioLong`):
  ```ts
  {
    name: "bannerImage",
    type: "upload",
    relationTo: "media",
    admin: {
      description: "Full-bleed banner background on /about. Optional — falls back to an accent gradient.",
    },
  },
  {
    name: "bannerEyebrow",
    type: "text",
    admin: { description: "Small label above the banner heading. Default: 'Get to know'." },
  },
  {
    name: "bannerHeading",
    type: "text",
    admin: { description: "Banner headline. Default: 'Meet {name}'." },
  },
  {
    name: "storyImage",
    type: "upload",
    relationTo: "media",
    admin: { description: "Photo shown in the 'My story' split. Optional." },
  },
  ```

- [ ] **Step 2: Regenerate Payload types.**
  Run: `pnpm generate:types`
  Expected: `payload-types.ts` updated; `SiteSetting` now has `bannerImage?`, `bannerEyebrow?`, `bannerHeading?`, `storyImage?`. Verify: `grep -n "bannerImage\|bannerEyebrow\|bannerHeading\|storyImage" payload-types.ts` prints 4+ matches.

- [ ] **Step 3: Typecheck.**
  Run: `pnpm exec tsc --noEmit`
  Expected: PASS (no errors).

- [ ] **Step 4: Commit checkpoint** (user commits)
  Message: `feat(about): add banner + story CMS fields`

### Task 1.2: Add getters for the new fields

**Files:** Modify `lib/site-settings.ts`

- [ ] **Step 1: Add getters.** Append near the other field getters (after `getPortrait`). `cleanString`, `getMediaUrl`, `getSiteName` are already in this file.
  ```ts
  export function getBannerImage(settings: SiteSetting): Media | null {
    return getMediaUrl(settings.bannerImage) ? (settings.bannerImage as Media) : null;
  }

  export function getBannerEyebrow(settings: SiteSetting): string {
    return cleanString(settings.bannerEyebrow) ?? "Get to know";
  }

  export function getBannerHeading(settings: SiteSetting): string {
    return cleanString(settings.bannerHeading) ?? `Meet ${getSiteName(settings)}`;
  }

  export function getStoryImage(settings: SiteSetting): Media | null {
    return getMediaUrl(settings.storyImage) ? (settings.storyImage as Media) : null;
  }
  ```

- [ ] **Step 2: Typecheck.**
  Run: `pnpm exec tsc --noEmit`
  Expected: PASS.

- [ ] **Step 3: Commit checkpoint** (user commits)
  Message: `feat(about): add banner/story getters`

### Task 1.3: Add depth-1 post getter for cards

**Files:** Modify `lib/posts.ts`

- [ ] **Step 1: Add `getRecentPostsForCards`.** Place beside `getRecentPublishedPostsForFeed`. It is identical except `depth: 1` so `coverImage` resolves to a `Media` object.
  ```ts
  export async function getRecentPostsForCards(limit = 2) {
    const payload = await getPayloadClient();

    const result = await payload.find({
      collection: "posts",
      depth: 1,
      limit,
      sort: "-publishedAt",
      where: {
        status: {
          equals: "published",
        },
      },
    });

    return result.docs as Post[];
  }
  ```

- [ ] **Step 2: Typecheck.**
  Run: `pnpm exec tsc --noEmit`
  Expected: PASS.

- [ ] **Step 3: Commit checkpoint** (user commits)
  Message: `feat(about): add depth-1 post getter for cards`

---

## Chunk 2: Motion primitive + base CSS

### Task 2.1: `FloatCard` hover-lift primitive

**Files:** Create `components/about/float-card.tsx`

- [ ] **Step 1: Create the component.** JS only toggles a state attribute; the transform/shadow live in CSS so reduced-motion can suppress them (deliberate divergence from the `cooldivs` inline-style prototype).
  ```tsx
  "use client";

  import { useState } from "react";

  type Props = {
    as?: "article" | "div" | "li";
    children: React.ReactNode;
    className?: string;
    lift?: number;
  };

  export function FloatCard({ as = "div", children, className, lift = 8 }: Props) {
    const [hovered, setHovered] = useState(false);
    const Tag = as;
    return (
      <Tag
        className={className ? `about-float ${className}` : "about-float"}
        data-hovered={hovered ? "true" : undefined}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{ "--about-lift": `${lift}px` } as React.CSSProperties}
      >
        {children}
      </Tag>
    );
  }
  ```

- [ ] **Step 2: Add `.about-float` CSS** to `app/globals.css` (in the `about-*` region, inside the existing `@layer components` block):
  ```css
  .about-float {
    transition:
      transform 300ms ease,
      box-shadow 300ms ease;
  }
  .about-float[data-hovered="true"] {
    transform: translateY(calc(-1 * var(--about-lift, 8px)));
    box-shadow: var(--shadow);
  }
  @media (prefers-reduced-motion: reduce) {
    .about-float {
      transition: none;
    }
    .about-float[data-hovered="true"] {
      transform: none;
    }
  }
  ```

- [ ] **Step 3: Typecheck + lint.**
  Run: `pnpm exec tsc --noEmit && pnpm lint`
  Expected: PASS (component is unused for now — that's fine; it is consumed in Chunk 3).

- [ ] **Step 4: Commit checkpoint** (user commits)
  Message: `feat(about): add FloatCard hover-lift primitive`

---

## Chunk 3: Section components

> Each component is presentational and self-hides on empty data. After each task: `pnpm exec tsc --noEmit && pnpm lint`. They are wired into the page in Chunk 4, so build/e2e validation lands there.

### Task 3.1: Restyle `AboutHero`

**Files:** Modify `components/about/about-hero.tsx`; Modify `app/globals.css`

- [ ] **Step 1: Add `lookingFor` to props and render the cooldivs hero.** Wrap in `FloatCard`, add an eyebrow, keep the parallax portrait (switch the circle to a rounded rectangle via CSS in step 2), append an optional `lookingFor` line under the actions.
  ```tsx
  import Image from "next/image";
  import Link from "next/link";

  import type { Media } from "@/payload-types";

  import { MediaImage } from "@/components/media-image";

  import { FloatCard } from "./float-card";
  import { Parallax } from "./parallax";

  type Props = {
    currentFocus: null | string;
    focusAreas: string[];
    headline: string;
    lookingFor: null | string;
    name: string;
    portrait: Media | null;
  };

  export function AboutHero({
    currentFocus,
    focusAreas,
    headline,
    lookingFor,
    name,
    portrait,
  }: Props) {
    return (
      <FloatCard className="about-hero" lift={4}>
        <div className="about-hero-text">
          <p className="about-eyebrow">About</p>
          <h2 className="about-hero-name">Hi, I&apos;m {name}</h2>
          <p className="about-hero-headline">{headline}</p>
          {focusAreas.length > 0 ? (
            <div className="about-chips">
              {focusAreas.map((label) => (
                <span className="tag-pill" key={label}>
                  {label}
                </span>
              ))}
            </div>
          ) : null}
          {currentFocus ? (
            <div>
              <span className="about-now">Now · {currentFocus}</span>
            </div>
          ) : null}
          <div className="about-hero-actions">
            <Link className="action-link action-primary" href="/projects">
              View projects
            </Link>
            <Link className="action-link action-secondary" href="/contact">
              Contact
            </Link>
          </div>
          {lookingFor ? <p className="about-hero-looking">{lookingFor}</p> : null}
        </div>
        <Parallax speed={6}>
          {portrait ? (
            <MediaImage
              className="about-portrait"
              media={portrait}
              priority
              sizes="(min-width: 720px) 220px, 160px"
            />
          ) : (
            <div className="about-portrait">
              <Image
                alt={name}
                className="object-cover"
                fill
                priority
                sizes="(min-width: 720px) 220px, 160px"
                src="/photo_author.png"
              />
            </div>
          )}
        </Parallax>
      </FloatCard>
    );
  }
  ```

- [ ] **Step 2: Update hero CSS** in `app/globals.css`. Replace the existing `.about-hero` / `.about-portrait` rules so the text sits left, portrait right, portrait is a rounded rectangle; add `.about-eyebrow`, `.about-hero-text`, `.about-hero-looking`.
  ```css
  .about-eyebrow {
    margin: 0 0 0.5rem;
    font-size: 0.8rem;
    font-weight: 800;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--site-accent);
  }
  .about-hero {
    display: grid;
    gap: 2rem;
    align-items: center;
    grid-template-columns: minmax(0, 1fr);
    margin-top: 1rem;
    padding-bottom: 2.5rem;
    border-bottom: 1px solid var(--line);
  }
  @media (min-width: 720px) {
    .about-hero {
      grid-template-columns: minmax(0, 1fr) auto;
    }
  }
  .about-portrait {
    position: relative;
    width: 10rem;
    height: 10rem;
    border-radius: var(--radius-xl);
    overflow: hidden;
    border: 1px solid var(--line);
    box-shadow: var(--shadow);
    background: var(--surface-muted);
  }
  @media (min-width: 720px) {
    .about-portrait {
      width: 13.75rem;
      height: 13.75rem;
    }
  }
  .about-hero-looking {
    margin: 1rem 0 0;
    color: var(--site-muted);
    font-size: 0.9rem;
    line-height: 1.6;
    max-width: 34rem;
  }
  ```
  (Keep existing `.about-hero-name`, `.about-hero-headline`, `.about-chips`, `.about-now`, `.about-hero-actions`; remove `.about-portrait-fallback` only if unused after this change — verify with `grep -rn "about-portrait-fallback" app components`.)

- [ ] **Step 3: Typecheck + lint.**
  Run: `pnpm exec tsc --noEmit && pnpm lint`
  Expected: PASS. (`page.tsx` will error on the new required `lookingFor` prop until Chunk 4 — acceptable within this chunk; if the executor wants a green tree now, pass `lookingFor={lookingFor}` in page.tsx as a quick follow, otherwise it is fixed in Task 4.1.)

- [ ] **Step 4: Commit checkpoint** (user commits)
  Message: `feat(about): restyle hero to photo-narrative layout`

### Task 3.2: `AboutBanner`

**Files:** Create `components/about/about-banner.tsx`; Modify `app/globals.css`

- [ ] **Step 1: Create the component.** Always renders; gradient fallback when no image; small lift on the full-bleed band.
  ```tsx
  import type { Media } from "@/payload-types";

  import { MediaImage } from "@/components/media-image";

  import { FloatCard } from "./float-card";

  type Props = {
    eyebrow: string;
    heading: string;
    image: Media | null;
  };

  export function AboutBanner({ eyebrow, heading, image }: Props) {
    return (
      <FloatCard className="about-banner" lift={3}>
        {image ? (
          <MediaImage
            className="about-banner-media"
            media={image}
            sizes="100vw"
          />
        ) : (
          <div className="about-banner-media about-banner-media--fallback" />
        )}
        <div className="about-banner-overlay">
          <p className="about-banner-eyebrow">{eyebrow}</p>
          <h2 className="about-banner-heading">{heading}</h2>
        </div>
      </FloatCard>
    );
  }
  ```

- [ ] **Step 2: Add CSS.** Full-bleed band; the overlay sits above the media; gradient fallback uses accent tokens.
  ```css
  .about-banner {
    position: relative;
    width: 100%;
    height: 16rem;
    margin-top: 2.5rem;
    border-radius: var(--radius-lg);
    overflow: hidden;
  }
  .about-banner-media {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }
  .about-banner-media--fallback {
    background: linear-gradient(
      135deg,
      var(--site-accent),
      color-mix(in srgb, var(--site-accent) 55%, var(--gold))
    );
  }
  .about-banner-overlay {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 0.5rem;
    background: rgb(0 0 0 / 0.45);
    color: #fff;
  }
  .about-banner-eyebrow {
    margin: 0;
    font-size: 0.75rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: rgb(255 255 255 / 0.7);
  }
  .about-banner-heading {
    margin: 0;
    font-size: clamp(1.6rem, 4vw, 2.4rem);
    font-weight: 850;
  }
  @media (max-width: 640px) {
    .about-banner {
      height: 12rem;
    }
  }
  ```
  **CSS convention (confirmed):** `app/globals.css` is plain global CSS (not CSS Modules), and `MediaImage` renders a wrapper `<div className=...>` containing a `next/image` with `fill` + `object-cover`. The established pattern (see `.about-portrait`, `.about-outside-photo`) styles **only the wrapper class** — never a descendant `img` selector. So all image rules in this plan target the wrapper class alone (no `:global()`, no `... img`).

- [ ] **Step 3: Typecheck + lint.**
  Run: `pnpm exec tsc --noEmit && pnpm lint`
  Expected: PASS.

- [ ] **Step 4: Commit checkpoint** (user commits)
  Message: `feat(about): add full-bleed banner section`

### Task 3.3: `StorySplit`

**Files:** Create `components/about/story-split.tsx`; Modify `app/globals.css`

- [ ] **Step 1: Create the component.** Returns `null` when `body` is empty; omits the photo card when `image` is null. Vertical rotated label left, text + optional photo right.
  ```tsx
  import type { Media } from "@/payload-types";

  import { MediaImage } from "@/components/media-image";

  import { FloatCard } from "./float-card";

  type Props = {
    body: null | string;
    image: Media | null;
    label: string;
  };

  export function StorySplit({ body, image, label }: Props) {
    if (!body) {
      return null;
    }
    return (
      <section className="about-story">
        <p className="about-story-label">{label}</p>
        <div className="about-story-main">
          <FloatCard className="about-story-text">
            <p className="about-section-body whitespace-pre-line">{body}</p>
          </FloatCard>
          {image ? (
            <FloatCard className="about-story-photo">
              <MediaImage
                className="about-story-image"
                media={image}
                sizes="(min-width: 720px) 36rem, 100vw"
              />
            </FloatCard>
          ) : null}
        </div>
      </section>
    );
  }
  ```

- [ ] **Step 2: Add CSS.**
  ```css
  .about-story {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 1.5rem;
    margin-top: 3rem;
    padding-bottom: 2.5rem;
    border-bottom: 1px solid var(--line);
  }
  @media (min-width: 720px) {
    .about-story {
      grid-template-columns: 3rem minmax(0, 1fr);
    }
  }
  .about-story-label {
    margin: 0;
    font-size: 0.75rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--site-muted);
  }
  @media (min-width: 720px) {
    .about-story-label {
      writing-mode: vertical-lr;
      transform: rotate(180deg);
      align-self: start;
    }
  }
  @media (max-width: 719px) {
    .about-story-label {
      /* horizontal on mobile */
    }
  }
  .about-story-main {
    display: grid;
    gap: 1.25rem;
  }
  .about-story-image {
    position: relative;
    width: 100%;
    height: 14rem;
    border-radius: var(--radius-lg);
    overflow: hidden;
  }
  ```
  (Style only the wrapper class — see the CSS convention note in Task 3.2 Step 2.)

- [ ] **Step 3: Typecheck + lint.**
  Run: `pnpm exec tsc --noEmit && pnpm lint`
  Expected: PASS.

- [ ] **Step 4: Commit checkpoint** (user commits)
  Message: `feat(about): add story split section`

### Task 3.4: `ValuesSplit`

**Files:** Create `components/about/values-split.tsx`; Modify `app/globals.css`

- [ ] **Step 1: Create the component.** Value cards from `howIWork` (point → title, competency → micro-label), optional photo right, `StrengthsAntiBio` folded beneath. Returns `null` when all three inputs are empty. Reuses the existing `HowIWorkItem` type and `StrengthsAntiBio` component.
  ```tsx
  import type { HowIWorkItem } from "@/lib/site-settings";
  import type { Media } from "@/payload-types";

  import { MediaImage } from "@/components/media-image";

  import { FloatCard } from "./float-card";
  import { StrengthsAntiBio } from "./strengths-anti-bio";

  type Props = {
    heading: string;
    image: Media | null;
    items: HowIWorkItem[];
    notForMe: string[];
    strengths: string[];
  };

  export function ValuesSplit({
    heading,
    image,
    items,
    notForMe,
    strengths,
  }: Props) {
    if (items.length === 0 && strengths.length === 0 && notForMe.length === 0) {
      return null;
    }
    return (
      <section className="about-values">
        <div className="about-values-main">
          <h2 className="about-section-title">{heading}</h2>
          {items.length > 0 ? (
            <div className="about-values-cards">
              {items.map((item) => (
                <FloatCard
                  as="article"
                  className="about-value-card"
                  key={item.point}
                >
                  <p className="about-value-title">{item.point}</p>
                  {item.competency ? (
                    <span className="about-howiwork-competency">
                      {item.competency}
                    </span>
                  ) : null}
                </FloatCard>
              ))}
            </div>
          ) : null}
          {strengths.length > 0 || notForMe.length > 0 ? (
            <div className="about-values-contrast">
              <StrengthsAntiBio notForMe={notForMe} strengths={strengths} />
            </div>
          ) : null}
        </div>
        {image ? (
          <FloatCard className="about-values-photo">
            <MediaImage
              className="about-values-image"
              media={image}
              sizes="(min-width: 960px) 18rem, 100vw"
            />
          </FloatCard>
        ) : null}
      </section>
    );
  }
  ```

- [ ] **Step 2: Add CSS** (reuse `.about-howiwork-competency`, `.about-section-title`, `.about-contrast*` which already exist):
  ```css
  .about-values {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 2rem;
    margin-top: 3rem;
    padding-bottom: 2.5rem;
    border-bottom: 1px solid var(--line);
  }
  @media (min-width: 960px) {
    .about-values {
      grid-template-columns: minmax(0, 1fr) 18rem;
      align-items: start;
    }
  }
  .about-values-cards {
    display: grid;
    gap: 1rem;
    margin-top: 1.25rem;
    grid-template-columns: minmax(0, 1fr);
  }
  @media (min-width: 640px) {
    .about-values-cards {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  .about-value-card {
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: var(--radius-md);
    padding: 1rem 1.1rem;
  }
  .about-value-title {
    margin: 0;
    color: var(--site-foreground);
    font-weight: 700;
  }
  .about-values-contrast {
    margin-top: 1.75rem;
  }
  .about-values-image {
    position: relative;
    width: 100%;
    height: 100%;
    min-height: 20rem;
    border-radius: var(--radius-lg);
    overflow: hidden;
  }
  ```

- [ ] **Step 3: Typecheck + lint.**
  Run: `pnpm exec tsc --noEmit && pnpm lint`
  Expected: PASS.

- [ ] **Step 4: Commit checkpoint** (user commits)
  Message: `feat(about): add values split with folded strengths`

### Task 3.5: `SelectedWork`

**Files:** Create `components/about/selected-work.tsx`; Modify `app/globals.css`

- [ ] **Step 1: Create the component.** Up to two image-led cards; gradient cover fallback when `coverImage` is null; kind eyebrow + title; links to the item. Returns `null` when no items. (Item assembly + the "See all" target live in the page; this component just renders.)
  ```tsx
  import Link from "next/link";

  import type { Media } from "@/payload-types";

  import { MediaImage } from "@/components/media-image";

  import { FloatCard } from "./float-card";

  export type SelectedWorkItem = {
    coverImage: Media | null;
    href: string;
    kind: "post" | "project";
    title: string;
  };

  type Props = {
    items: SelectedWorkItem[];
  };

  const KIND_LABEL: Record<SelectedWorkItem["kind"], string> = {
    post: "Writing",
    project: "Project",
  };

  export function SelectedWork({ items }: Props) {
    if (items.length === 0) {
      return null;
    }
    return (
      <section className="about-selected">
        <div className="about-selected-head">
          <h2 className="about-section-title">Selected work</h2>
          <Link className="about-selected-viewall" href="/projects">
            See all →
          </Link>
        </div>
        <div className="about-selected-grid">
          {items.map((item) => (
            <FloatCard
              as="article"
              className="about-selected-card"
              key={item.href}
            >
              <Link className="about-selected-link" href={item.href}>
                {item.coverImage ? (
                  <MediaImage
                    className="about-selected-cover"
                    media={item.coverImage}
                    sizes="(min-width: 720px) 22rem, 100vw"
                  />
                ) : (
                  <span className="about-selected-cover about-selected-cover--fallback" />
                )}
                <span className="about-selected-meta">
                  <span className="about-selected-kind">
                    {KIND_LABEL[item.kind]}
                  </span>
                  <span className="about-selected-title">{item.title}</span>
                </span>
              </Link>
            </FloatCard>
          ))}
        </div>
      </section>
    );
  }
  ```

- [ ] **Step 2: Add CSS.**
  ```css
  .about-selected {
    margin-top: 3rem;
  }
  .about-selected-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 1rem;
  }
  .about-selected-viewall {
    color: var(--site-accent);
    font-size: 0.85rem;
    font-weight: 600;
    text-decoration: none;
  }
  .about-selected-viewall:hover {
    text-decoration: underline;
  }
  .about-selected-grid {
    display: grid;
    gap: 1.5rem;
    margin-top: 1.25rem;
    grid-template-columns: minmax(0, 1fr);
  }
  @media (min-width: 720px) {
    .about-selected-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  .about-selected-card {
    border: 1px solid var(--line);
    border-radius: var(--radius-lg);
    overflow: hidden;
    background: var(--surface);
  }
  .about-selected-link {
    display: block;
    text-decoration: none;
    color: inherit;
  }
  .about-selected-cover {
    position: relative;
    display: block;
    width: 100%;
    height: 10rem;
  }
  .about-selected-cover--fallback {
    background: linear-gradient(
      135deg,
      var(--accent-soft),
      color-mix(in srgb, var(--site-accent) 30%, var(--surface-muted))
    );
  }
  .about-selected-meta {
    display: block;
    padding: 1rem 1.1rem;
  }
  .about-selected-kind {
    display: block;
    font-size: 0.7rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--site-muted);
    margin-bottom: 0.35rem;
  }
  .about-selected-title {
    display: block;
    color: var(--site-foreground);
    font-weight: 700;
    line-height: 1.4;
  }
  ```
  Remove the old `.about-selected-row`/`.about-selected-desc` rules only after confirming they have no remaining markup (Chunk 4 removes the old `SelectedList`).

- [ ] **Step 3: Typecheck + lint.**
  Run: `pnpm exec tsc --noEmit && pnpm lint`
  Expected: PASS.

- [ ] **Step 4: Commit checkpoint** (user commits)
  Message: `feat(about): add selected-work card row`

### Task 3.6: Restyle `OutsideWork`

**Files:** Modify `components/about/outside-work.tsx`; Modify `app/globals.css`

- [ ] **Step 1: Wrap body/photos in `FloatCard` and apply the split layout** (accent-soft surface already targeted by `.about-outside`). Keep the existing parallax on the first photo and the empty-state `null` guard.
  ```tsx
  import type { Media } from "@/payload-types";

  import { MediaImage } from "@/components/media-image";

  import { FloatCard } from "./float-card";
  import { Parallax } from "./parallax";

  type Props = {
    body: null | string;
    heading: null | string;
    photos: Media[];
  };

  export function OutsideWork({ body, heading, photos }: Props) {
    if (!heading && !body && photos.length === 0) {
      return null;
    }

    return (
      <div className="about-outside">
        <FloatCard className="about-outside-text" lift={4}>
          <h2 className="about-section-title">{heading ?? "Outside work"}</h2>
          {body ? <p className="about-section-body">{body}</p> : null}
        </FloatCard>
        {photos.length > 0 ? (
          <div className="about-outside-photos">
            {photos.map((photo, index) => {
              const image = (
                <MediaImage
                  className="about-outside-photo"
                  media={photo}
                  sizes="144px"
                />
              );
              return index === 0 ? (
                <Parallax key={photo.id} speed={4}>
                  {image}
                </Parallax>
              ) : (
                <div key={photo.id}>{image}</div>
              );
            })}
          </div>
        ) : null}
      </div>
    );
  }
  ```

- [ ] **Step 2: Update `.about-outside` CSS** to a split on the accent-soft surface (adjust the existing rules):
  ```css
  .about-outside {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 1.5rem;
    margin-top: 3rem;
    padding: 2rem;
    border-radius: var(--radius-lg);
    background: var(--accent-soft);
  }
  @media (min-width: 720px) {
    .about-outside {
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: center;
    }
  }
  ```
  (Keep existing `.about-outside-photos` / `.about-outside-photo` rules.)

- [ ] **Step 3: Typecheck + lint.**
  Run: `pnpm exec tsc --noEmit && pnpm lint`
  Expected: PASS.

- [ ] **Step 4: Commit checkpoint** (user commits)
  Message: `feat(about): restyle outside-work as accent split`

---

## Chunk 4: Page assembly + cleanup

### Task 4.1: Rewrite `app/(site)/about/page.tsx`

**Files:** Modify `app/(site)/about/page.tsx`

- [ ] **Step 1: Update imports.** Remove `HowIWork`, `OnThisPage`, `SelectedList`, `StrengthsAntiBio` (now used inside `ValuesSplit`). Add `AboutBanner`, `StorySplit`, `ValuesSplit`, `SelectedWork` (+ its `SelectedWorkItem` type), and the new getters / post getter.
  ```ts
  import { AboutBanner } from "@/components/about/about-banner";
  import { AboutHero } from "@/components/about/about-hero";
  import { OutsideWork } from "@/components/about/outside-work";
  import { Reveal } from "@/components/about/reveal";
  import { SelectedWork, type SelectedWorkItem } from "@/components/about/selected-work";
  import { StorySplit } from "@/components/about/story-split";
  import { ValuesSplit } from "@/components/about/values-split";
  // getters:
  import {
    getBannerEyebrow,
    getBannerHeading,
    getBannerImage,
    getStoryImage,
    // ...existing getters still used...
  } from "@/lib/site-settings";
  import { getRecentPostsForCards } from "@/lib/posts";
  ```

- [ ] **Step 2: Update data fetching + derivations.** Change limits to 2 and swap the post getter; resolve `coverImage` via `getMediaUrl`/`isMedia` from `@/lib/media`.
  ```ts
  const [settings, projects, posts] = await Promise.all([
    getSiteSettings(),
    getFeaturedProjects(2),
    getRecentPostsForCards(2),
  ]);

  // existing derivations stay: name, headline, portrait, focusAreas,
  // currentFocus, bio (= getBioLong ?? getSiteBio), howIWork, strengths,
  // notForMe, lookingFor, personal

  const bannerImage = getBannerImage(settings);
  const bannerEyebrow = getBannerEyebrow(settings);
  const bannerHeading = getBannerHeading(settings);
  const storyImage = getStoryImage(settings);
  ```

- [ ] **Step 3: Build the `selectedWork` items** (≤2; prefer 1 project + 1 post when both exist, else fill from what's available). Use `isMedia` so unresolved covers become `null`.
  ```ts
  import { isMedia } from "@/lib/media";

  const projectCard = (p: (typeof projects)[number]): SelectedWorkItem => ({
    coverImage: isMedia(p.coverImage) ? p.coverImage : null,
    href: `/projects/${p.slug}`,
    kind: "project",
    title: p.title,
  });
  const postCard = (p: (typeof posts)[number]): SelectedWorkItem => ({
    coverImage: isMedia(p.coverImage) ? p.coverImage : null,
    href: `/blog/${p.slug}`,
    kind: "post",
    title: p.title,
  });

  const selectedWork: SelectedWorkItem[] = [];
  if (projects[0]) selectedWork.push(projectCard(projects[0]));
  if (posts[0]) selectedWork.push(postCard(posts[0]));
  // Backfill to 2 only if one source was empty:
  if (selectedWork.length < 2 && projects[1]) selectedWork.push(projectCard(projects[1]));
  if (selectedWork.length < 2 && posts[1]) selectedWork.push(postCard(posts[1]));
  ```
  Common case: 1 project + 1 post. Each source item is pushed at most once and the array never exceeds 2 (trace: at most one backfill fires because the first two `if`s already added ≤2, and each backfill is guarded by `length < 2`). If both `projects[0]` and `posts[0]` exist, neither backfill runs.

- [ ] **Step 4: Replace the JSX** between `<main>` and the closing social-links panel. Drop `<h1 className="page-title">`-only-grid; keep a visually-hidden or visible "About" h1 for accessibility and the existing e2e `getByRole("heading", { name: "About" })`. Remove the `about-grid`/`OnThisPage` wrapper; stack sections, each wrapped in `Reveal` (except hero).
  ```tsx
  return (
    <div className="site-page">
      <SiteHeader />
      <main className="site-main" data-page>
        <h1 className="page-title">About</h1>
        <AboutHero
          currentFocus={currentFocus}
          focusAreas={focusAreas}
          headline={headline}
          lookingFor={lookingFor}
          name={name}
          portrait={portrait}
        />
        <Reveal as="section" className="about-section">
          <AboutBanner eyebrow={bannerEyebrow} heading={bannerHeading} image={bannerImage} />
        </Reveal>
        <Reveal as="section" className="about-section">
          <StorySplit body={bio} image={storyImage} label="My story" />
        </Reveal>
        <Reveal as="section" className="about-section">
          <ValuesSplit
            heading="What I value"
            image={personal?.photos[0] ?? null}
            items={howIWork}
            notForMe={notForMe}
            strengths={strengths}
          />
        </Reveal>
        <Reveal as="section" className="about-section">
          <SelectedWork items={selectedWork} />
        </Reveal>
        {personal ? (
          <Reveal as="section" className="about-section">
            <OutsideWork body={personal.body} heading={personal.heading} photos={personal.photos} />
          </Reveal>
        ) : null}
        <div className="content-panel mt-10">
          <SocialLinks links={settings.socialLinks} />
        </div>
      </main>
    </div>
  );
  ```
  Remove the now-unused `sections`/`projectItems`/`postItems`/`hasStrengths` locals. Confirm `personal.photos` typing (it's `Media[]` from `getPersonal`).

- [ ] **Step 5: Typecheck + lint.**
  Run: `pnpm exec tsc --noEmit && pnpm lint`
  Expected: PASS, no unused-import/var warnings.

- [ ] **Step 6: Build.**
  Run: `pnpm build`
  Expected: PASS; `/about` compiles.

- [ ] **Step 7: Commit checkpoint** (user commits)
  Message: `feat(about): assemble photo-narrative page`

### Task 4.2: CSS cleanup — remove orphaned rules

**Files:** Modify `app/globals.css`

- [ ] **Step 1: Find orphaned selectors.** The three orphan components (`on-this-page.tsx`, `how-i-work.tsx`, `selected-list.tsx`) are flagged-but-not-deleted in Task 4.3, yet they still *reference* `.about-index*`, `.about-howiwork*`, `.about-selected-row/-desc` — so exclude them from the grep, otherwise they look like live usage:
  Run: `grep -rn "about-grid\|about-index\|about-howiwork\b\|about-selected-row\|about-selected-desc\|about-portrait-fallback" app components --include=*.tsx | grep -vE "components/about/(on-this-page|how-i-work|selected-list)\.tsx"`
  Expected: **no output** (zero live `.tsx` usages). Any line printed means the class is still used by live markup — keep that rule. (`.about-grid` lives only in the rewritten `page.tsx`; `.about-portrait-fallback` and the others are referenced only by the orphan files or by `globals.css` itself.)

- [ ] **Step 2: Remove the confirmed-dead rules** from `app/globals.css`: `.about-grid` (+ its media query), `.about-index*`, `.about-selected-row`, `.about-selected-desc`, `.about-portrait-fallback` (if unused), and the old `.about-howiwork`/`.about-howiwork-item`/`.about-howiwork-point` grid rules **iff** `HowIWork` markup is gone (keep `.about-howiwork-competency` — `ValuesSplit` uses it).

- [ ] **Step 3: Typecheck + lint + build.**
  Run: `pnpm exec tsc --noEmit && pnpm lint && pnpm build`
  Expected: PASS.

- [ ] **Step 4: Commit checkpoint** (user commits)
  Message: `chore(about): remove orphaned dossier CSS`

### Task 4.3: Flag orphaned components

**Files:** none (report only)

- [ ] **Step 1: Confirm orphans.**
  Run: `grep -rn "on-this-page\|how-i-work\|selected-list\|OnThisPage\|HowIWork\|SelectedList" app components`
  Expected: no usages outside their own files.

- [ ] **Step 2: Report** the now-unused files (`components/about/on-this-page.tsx`, `how-i-work.tsx`, `selected-list.tsx`) to the user as dead code. **Do not delete** (pre-existing files; per CLAUDE.md §3, mention don't delete unless the user confirms).

---

## Chunk 5: Verification (e2e)

### Task 5.1: Fix the existing about assertion

**Files:** Modify `tests/e2e/public-pages.spec.ts`

- [ ] **Step 1: Replace the stale `.about-grid` assertion** (~line 97). The grid no longer exists; assert the new layout instead.
  ```ts
  await navigation.getByRole("link", { name: "About", exact: true }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.getByRole("heading", { name: "About" })).toBeVisible();
  await expect(page.locator(".about-hero")).toBeVisible();
  await expect(page.getByRole("link", { name: "View projects" })).toBeVisible();
  ```

- [ ] **Step 2: Run the suite.**
  Run: `pnpm test:e2e -- public-pages`
  Expected: PASS (requires DB seeded — run `pnpm seed` first if needed).

- [ ] **Step 3: Commit checkpoint** (user commits)
  Message: `test(about): update e2e for new layout`

### Task 5.2: Add an about-page e2e

**Files:** Create `tests/e2e/about.spec.ts`

- [ ] **Step 1: Write the test first** (TDD at the e2e level). It must fail if any core section is missing.
  ```ts
  import { expect, test } from "@playwright/test";

  test("about page renders the photo-narrative sections", async ({ page }) => {
    await page.goto("/about");

    await expect(page.getByRole("heading", { name: "About" })).toBeVisible();
    await expect(page.locator(".about-hero")).toBeVisible();
    await expect(page.locator(".about-banner")).toBeVisible();
    // banner always renders (image or gradient fallback):
    await expect(page.locator(".about-banner-media, .about-banner-media--fallback")).toBeVisible();
    await expect(page.getByRole("link", { name: "View projects" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Contact" })).toBeVisible();
    // sticky dossier index is gone:
    await expect(page.locator(".about-index")).toHaveCount(0);
    await expect(page.locator(".about-grid")).toHaveCount(0);
  });

  test("about hover-lift is suppressed under reduced motion", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto("/about");
    const hero = page.locator(".about-hero");
    await hero.hover();
    // transform stays 'none' (no lift) under reduced motion:
    await expect
      .poll(async () => hero.evaluate((el) => getComputedStyle(el).transform))
      .toBe("none");
    await context.close();
  });
  ```

- [ ] **Step 2: Run it.**
  Run: `pnpm test:e2e -- about`
  Expected: PASS. If a section asserted-visible is empty in seed data, either seed that field (`pnpm seed` / admin) or relax that assertion to `.toHaveCount(0)`-tolerant — but banner + hero must always show.

- [ ] **Step 3: Full gate.**
  Run: `pnpm exec tsc --noEmit && pnpm lint && pnpm build && pnpm test:e2e`
  Expected: ALL PASS.

- [ ] **Step 4: Commit checkpoint** (user commits)
  Message: `test(about): add photo-narrative e2e`

### Task 5.3: Manual visual pass

- [ ] **Step 1:** `pnpm dev`, open `http://127.0.0.1:3000/about`. Verify against the spec diagram: hero (text left / portrait right), full-bleed banner (or gradient), story split (vertical label on desktop), values cards + folded strengths + photo, two selected-work cards (project + post), outside-work accent split, contact. Hover lifts each card.
- [ ] **Step 2:** Resize to <720px: sections stack, vertical label horizontal/hidden, cards full-width.
- [ ] **Step 3:** OS reduced-motion on: no lift, no reveal, no parallax; all content visible.
- [ ] **Step 4:** Empty-data sanity (optional, via admin): unset `bannerImage` → gradient band; unset `storyImage` → text-only story; unset `personal` → outside-work omitted.

---

## Done criteria

- [ ] `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm build`, `pnpm test:e2e` all pass.
- [ ] `/about` matches the spec section order and self-hides empty sections.
- [ ] No `.about-grid` / `.about-index` markup or dangling CSS selectors remain.
- [ ] Hover-lift works and is suppressed under reduced motion.
- [ ] Orphaned components reported to the user (not deleted).
