import { getMediaUrl } from "@/lib/media";
import { getPostTypeLabel } from "@/lib/post-type";
import { cn } from "@/lib/utils";
import type { Post, Tag } from "@/payload-types";

import { MediaImage } from "./media-image";

type Props = {
  className?: string;
  post: Post;
  priority?: boolean;
  sizes: string;
};

function getVariant(post: Post) {
  if (post.type === "case-study") return "pulse";

  // Alternate essay covers by slug so neighbouring cards differ.
  const sum = [...post.slug].reduce((total, char) => total + char.charCodeAt(0), 0);

  return sum % 2 === 0 ? "circles" : "grid";
}

export function PostCover({ className, post, priority, sizes }: Props) {
  if (getMediaUrl(post.coverImage)) {
    return (
      <MediaImage
        className={cn("post-cover", className)}
        media={post.coverImage}
        priority={priority}
        sizes={sizes}
      />
    );
  }

  // Typographic cover for posts without an image: type label plus first tag.
  const variant = getVariant(post);
  const typeLabel = getPostTypeLabel(post.type);
  const firstTag = post.tags?.find(
    (tag): tag is Tag => typeof tag === "object" && tag !== null,
  );

  return (
    <div
      aria-hidden="true"
      className={cn("post-cover", className)}
      data-variant={variant}
    >
      {variant === "circles" ? (
        <svg
          className="absolute -top-12 -right-12 h-auto w-4/5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 200 200"
        >
          <g opacity="0.15" strokeWidth="1.5">
            <circle cx="100" cy="100" r="30" />
            <circle cx="100" cy="100" r="60" />
            <circle cx="100" cy="100" r="90" />
          </g>
          <circle cx="100" cy="100" fill="currentColor" r="8" stroke="none" />
        </svg>
      ) : null}
      {variant === "pulse" ? (
        <svg
          className="absolute top-16 left-0 h-auto w-full"
          fill="none"
          opacity="0.55"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3"
          viewBox="0 0 300 120"
        >
          <path d="M0 70h70l18-40 26 76 22-56 16 20h148" />
        </svg>
      ) : null}
      <span className="post-cover-label">{typeLabel}</span>
      <span className="post-cover-word">{firstTag?.name ?? typeLabel}</span>
    </div>
  );
}
