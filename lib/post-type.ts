import type { Where } from "payload";

export const POST_TYPES = ["essay", "case-study"] as const;

export type PostType = (typeof POST_TYPES)[number];

const POST_TYPE_LABELS: Record<PostType, string> = {
  "case-study": "Case study",
  essay: "Essay",
};

export function normalizePostType(value: unknown): PostType | undefined {
  return POST_TYPES.includes(value as PostType) ? (value as PostType) : undefined;
}

export function getPostTypeLabel(value: unknown) {
  return POST_TYPE_LABELS[normalizePostType(value) ?? "essay"];
}

export function buildPostTypeWhere(type: PostType): Where {
  if (type === "essay") {
    return {
      or: [
        { type: { equals: "essay" } },
        { type: { exists: false } },
      ],
    };
  }

  return { type: { equals: type } };
}

export function buildPostTypeFilterHref(type?: PostType, query = "") {
  const params = new URLSearchParams();
  const normalizedQuery = query.trim();

  if (normalizedQuery) {
    params.set("q", normalizedQuery);
  }

  if (type) {
    params.set("type", type);
  }

  const queryString = params.toString();

  return queryString ? `/blog?${queryString}` : "/blog";
}
