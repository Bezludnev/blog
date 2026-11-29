import Link from "next/link";

import {
  getCuratedLinkTypeLabel,
  isCuratedLinkType,
} from "@/lib/curated-link-utils";
import type { CuratedLink, Tag } from "@/payload-types";

function formatDate(value?: null | string) {
  if (!value) return "Unpublished";

  return new Intl.DateTimeFormat("en", {
    dateStyle: "long",
  }).format(new Date(value));
}

function getTags(item: CuratedLink) {
  return (item.tags || []).filter((tag): tag is Tag => {
    return typeof tag === "object" && tag !== null;
  });
}

export function CuratedLinkCard({ item }: { item: CuratedLink }) {
  const tags = getTags(item);
  const type = isCuratedLinkType(item.type) ? item.type : "other";
  const meta = [getCuratedLinkTypeLabel(type), item.source, formatDate(item.publishedAt)]
    .filter(Boolean)
    .join(" · ");

  return (
    <article className="note-row">
      <div className="note-row-main">
        <p className="note-row-meta">{meta}</p>
        <h2 className="note-row-title">
          <a href={item.url} rel="noreferrer" target="_blank">
            {item.title}
            <svg
              aria-hidden="true"
              fill="none"
              height="20"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              width="20"
            >
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
          </a>
        </h2>
        {item.summary ? (
          <p className="note-row-summary">{item.summary}</p>
        ) : null}
        {tags.length > 0 ? (
          <div className="tag-row mt-6 gap-3">
            {tags.map((tag) => (
              <Link
                className="tag-pill"
                href={`/tags/${tag.slug}`}
                key={tag.id}
              >
                {tag.name.toLowerCase()}
              </Link>
            ))}
          </div>
        ) : null}
      </div>
      {item.note ? (
        <div className="note-row-aside">
          <p className="note-bubble-reply">{item.note}</p>
        </div>
      ) : null}
    </article>
  );
}
