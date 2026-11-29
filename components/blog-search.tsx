import type { PostType } from "@/lib/post-type";
import { cn } from "@/lib/utils";

import { ArrowCircle } from "./arrow-link";

type Props = {
  className?: string;
  count: number;
  initialQuery: string;
  type?: PostType;
};

export function BlogSearch({ className, count, initialQuery, type }: Props) {
  return (
    <form
      action="/blog"
      className={cn("search-pill", className)}
      id="search"
      method="GET"
    >
      {type ? <input name="type" type="hidden" value={type} /> : null}
      <svg
        aria-hidden="true"
        className="muted-copy shrink-0"
        fill="none"
        height="22"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        viewBox="0 0 24 24"
        width="22"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <input
        aria-label="Search posts"
        defaultValue={initialQuery}
        name="q"
        placeholder="Search posts"
        type="search"
      />
      <span className="muted-copy shrink-0 text-lg">{count}</span>
      <button
        aria-label="Search"
        className="arrow-link cursor-pointer"
        type="submit"
      >
        <ArrowCircle />
      </button>
    </form>
  );
}
