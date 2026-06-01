/**
 * Demo content seed. Populates a handful of example documents so the site
 * renders as intended (positioning chips, Start here, Notes, Projects, About
 * proofs) instead of empty states.
 *
 * Run with: `pnpm seed` (alias for `payload run scripts/seed.ts`).
 *
 * Idempotent: collection docs are matched by slug and skipped if they already
 * exist; globals are overwritten with the demo values.
 */
import config from "@payload-config";
import { getPayload } from "payload";

type Payload = Awaited<ReturnType<typeof getPayload>>;

const DEMO_USER_EMAIL = process.env.SEED_USER_EMAIL ?? "demo@example.com";
const DEMO_USER_PASSWORD = process.env.SEED_USER_PASSWORD ?? "changeme123";

/** Build a minimal valid Lexical document from plain paragraphs. */
function richText(paragraphs: string[]) {
  return {
    root: {
      type: "root",
      format: "",
      indent: 0,
      version: 1,
      direction: "ltr",
      children: paragraphs.map((text) => ({
        type: "paragraph",
        format: "",
        indent: 0,
        version: 1,
        direction: "ltr",
        children: [
          {
            type: "text",
            text,
            format: 0,
            detail: 0,
            mode: "normal",
            style: "",
            version: 1,
          },
        ],
      })),
    },
  };
}

async function ensureAuthor(payload: Payload): Promise<string> {
  const existing = await payload.find({ collection: "users", limit: 1 });
  if (existing.docs.length > 0) {
    return String(existing.docs[0].id);
  }

  const created = await payload.create({
    collection: "users",
    data: {
      displayName: "Demo Author",
      email: DEMO_USER_EMAIL,
      password: DEMO_USER_PASSWORD,
      role: "admin",
    },
  });
  console.log(
    `  created admin user ${DEMO_USER_EMAIL} (password: ${DEMO_USER_PASSWORD})`,
  );
  return String(created.id);
}

async function upsertBySlug(
  payload: Payload,
  collection: "posts" | "projects" | "curated-links" | "tags",
  slug: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: Record<string, any>,
): Promise<string> {
  const existing = await payload.find({
    collection,
    where: { slug: { equals: slug } },
    limit: 1,
  });
  if (existing.docs.length > 0) {
    console.log(`  skip ${collection}/${slug} (exists)`);
    return String(existing.docs[0].id);
  }
  const created = await payload.create({ collection, data, draft: false } as never);
  console.log(`  created ${collection}/${slug}`);
  return String(created.id);
}

async function seed() {
  const payload = await getPayload({ config });

  console.log("Seeding demo content...");
  const author = await ensureAuthor(payload);

  // Tags
  const tagSystems = await upsertBySlug(payload, "tags", "systems", {
    name: "Systems",
    slug: "systems",
  });
  const tagTooling = await upsertBySlug(payload, "tags", "tooling", {
    name: "Tooling",
    slug: "tooling",
  });
  const tagReliability = await upsertBySlug(payload, "tags", "reliability", {
    name: "Reliability",
    slug: "reliability",
  });

  // Posts — essays + a case study
  const postEssay = await upsertBySlug(payload, "posts", "designing-for-failure", {
    title: "Designing for the failure you didn't plan for",
    slug: "designing-for-failure",
    type: "essay",
    excerpt:
      "The systems that survive aren't the ones with the cleverest happy path — they're the ones whose failure modes were boring on purpose.",
    content: richText([
      "Every distributed system is a negotiation with failure. The question is never whether a node, a network hop, or a dependency will fall over — it's whether your design already assumed it would.",
      "This is a placeholder essay seeded so the layout has something real to render. Replace it with your own writing through the admin panel.",
    ]),
    status: "published",
    publishedAt: new Date("2026-05-20").toISOString(),
    readingTime: 6,
    tags: [tagSystems, tagReliability],
    author,
  });

  await upsertBySlug(payload, "posts", "small-tools-big-leverage", {
    title: "Small tools, outsized leverage",
    slug: "small-tools-big-leverage",
    type: "essay",
    excerpt:
      "A 50-line script that removes a daily papercut beats a framework nobody adopts. Notes on building tooling teams actually keep.",
    content: richText([
      "Developer tooling earns its keep in seconds saved per day, multiplied across a team, compounded over a year. The math is almost always in favor of the small, sharp tool.",
      "Placeholder content — swap for the real thing via /admin.",
    ]),
    status: "published",
    publishedAt: new Date("2026-05-10").toISOString(),
    readingTime: 4,
    tags: [tagTooling],
    author,
  });

  const postCase = await upsertBySlug(payload, "posts", "cutting-deploy-time", {
    title: "Cutting deploy time from 40 to 6 minutes",
    slug: "cutting-deploy-time",
    type: "case-study",
    excerpt:
      "How a CI pipeline that everyone tolerated got rebuilt around caching, parallelism, and a ruthless look at what actually needed to run.",
    content: richText([
      "Context: a 40-minute pipeline was the silent tax on every change. Outcome: 6 minutes, with no loss of confidence in the test signal.",
      "This is a seeded case study placeholder showing how the Case Study post type renders. Replace with a real engagement.",
    ]),
    status: "published",
    publishedAt: new Date("2026-04-28").toISOString(),
    readingTime: 8,
    tags: [tagTooling, tagReliability],
    author,
  });

  // Projects
  const projObs = await upsertBySlug(payload, "projects", "observability-starter", {
    title: "Observability Starter",
    slug: "observability-starter",
    summary:
      "An opinionated drop-in for structured logs, traces, and RED metrics on a new service — sane defaults, no vendor lock-in.",
    description: richText([
      "A starter kit that wires up tracing, structured logging, and the four golden signals so a new service is observable on day one.",
      "Seeded placeholder project — edit in the admin panel.",
    ]),
    stack: [{ name: "TypeScript" }, { name: "OpenTelemetry" }, { name: "Grafana" }],
    repositoryUrl: "https://github.com/example/observability-starter",
    featured: true,
    sortOrder: 10,
    status: "published",
    publishedAt: new Date("2026-03-15").toISOString(),
  });

  await upsertBySlug(payload, "projects", "schema-diff", {
    title: "schema-diff",
    slug: "schema-diff",
    summary:
      "A tiny CLI that turns a database migration into a human-readable, review-friendly diff before it ever hits production.",
    description: richText([
      "schema-diff renders the real shape of a migration so reviewers see intent, not just SQL.",
      "Seeded placeholder project — replace with your own.",
    ]),
    stack: [{ name: "Go" }, { name: "PostgreSQL" }],
    repositoryUrl: "https://github.com/example/schema-diff",
    featured: true,
    sortOrder: 20,
    status: "published",
    publishedAt: new Date("2026-02-01").toISOString(),
  });

  // Notes (curated links)
  await upsertBySlug(payload, "curated-links", "note-tail-latency", {
    title: "The tail at scale",
    slug: "note-tail-latency",
    url: "https://research.google/pubs/the-tail-at-scale/",
    source: "Google Research",
    type: "article",
    summary:
      "The canonical paper on why p99 latency, not the average, defines how a system feels at scale.",
    note: "I come back to this every time someone optimizes the mean and wonders why users still complain.",
    status: "published",
    featured: true,
    sortOrder: 10,
    publishedAt: new Date("2026-05-18").toISOString(),
    tags: [tagReliability],
  });

  await upsertBySlug(payload, "curated-links", "note-ripgrep", {
    title: "ripgrep",
    slug: "note-ripgrep",
    url: "https://github.com/BurntSushi/ripgrep",
    source: "GitHub",
    type: "repo",
    summary:
      "A line-oriented search tool that's become muscle memory — fast enough that it changed how I navigate code.",
    note: "The kind of small, sharp tool the essays keep talking about.",
    status: "published",
    sortOrder: 20,
    publishedAt: new Date("2026-05-05").toISOString(),
    tags: [tagTooling],
  });

  // Site settings global
  await payload.updateGlobal({
    slug: "site-settings",
    data: {
      name: "Engineer",
      headline:
        "I build and stabilize the platforms other teams ship on.",
      bio: "I'm a software engineer focused on the systems layer — the infrastructure, tooling, and reliability work that lets product teams move fast without breaking in production. This is placeholder copy: edit it in the admin panel to make it yours.",
      contactEmail: "hello@example.com",
      socialLinks: [
        { label: "GitHub", url: "https://github.com/example" },
        { label: "LinkedIn", url: "https://www.linkedin.com/in/example" },
      ],
      focusAreas: [
        { label: "Distributed systems" },
        { label: "Developer tooling" },
        { label: "Reliability" },
      ],
      highlights: [
        {
          label: "Cut a core service's p99 latency by 60%",
          description: "Re-architected the hot path and the caching layer.",
        },
        {
          label: "Spoke at an internal platform engineering summit",
          url: "https://example.com/talk",
          description: "On designing tooling teams actually adopt.",
        },
        {
          label: "Maintainer of an open-source observability starter",
          url: "https://github.com/example/observability-starter",
        },
      ],
      profileSections: [
        {
          title: "How I work",
          body: "I start from the failure modes and work backward. I'd rather ship a boring system that survives a bad day than a clever one that surprises everyone at 3am.",
        },
      ],
      personal: {
        heading: "Beyond engineering",
        body: "Away from the keyboard I'm usually outdoors, behind a camera, or losing to my cat in a staring contest. This is placeholder copy for the human layer — swap in your own.",
      },
    },
  });
  console.log("  updated site-settings global");

  // Start here global
  await payload.updateGlobal({
    slug: "start-here",
    data: {
      groups: [
        {
          title: "If you have five minutes",
          description: "The pieces that best capture how I think about systems.",
          items: [
            {
              ref: { relationTo: "posts", value: postEssay },
              note: "My core argument for designing around failure from day one.",
            },
            {
              ref: { relationTo: "posts", value: postCase },
              note: "A concrete before/after on making CI fast without losing trust.",
            },
          ],
        },
        {
          title: "If you're hiring or collaborating",
          description: "Proof over prose — things I've actually shipped.",
          items: [
            {
              ref: { relationTo: "projects", value: projObs },
              note: "An opinionated take on making a new service observable on day one.",
            },
            {
              externalUrl: "https://github.com/example",
              note: "The rest of my open-source work lives here.",
            },
          ],
        },
      ],
    },
  });
  console.log("  updated start-here global");

  console.log("Done.");
}

try {
  await seed();
  process.exit(0);
} catch (error) {
  console.error(error);
  process.exit(1);
}
