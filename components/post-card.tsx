import Link from "next/link";

import { CopyUrlButton } from "./copy-url-button";
import { PostCover } from "./post-cover";
import type { Post } from "../payload-types";

function formatDate(value?: null | string) {
  if (!value) return "Unpublished";

  return new Intl.DateTimeFormat("en", {
    dateStyle: "long",
  }).format(new Date(value));
}

// "May 20, 2026 — 6 min read"; the reading time is dropped when not estimated.
export function getPostMeta(post: Post) {
  const date = formatDate(post.publishedAt);
  const minutes = post.readingTime;

  if (!minutes || !Number.isFinite(minutes) || minutes < 1) return date;

  return `${date} — ${Math.ceil(minutes)} min read`;
}

export function PostCard({ post }: { post: Post }) {
  const href = `/blog/${post.slug}`;

  return (
    <article className="post-card">
      <Link className="post-card-link" href={href}>
        <PostCover post={post} sizes="(min-width: 1024px) 400px, 100vw" />
        <p className="post-card-meta">{getPostMeta(post)}</p>
        <h3 className="post-card-title">{post.title}</h3>
      </Link>
      <CopyUrlButton className="copy-url-button" path={href} />
    </article>
  );
}
