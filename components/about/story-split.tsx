import type { Media } from "@/payload-types";

import { MediaImage } from "@/components/media-image";

type Props = {
  body: null | string;
  image: Media | null;
  label: string;
};

export function StorySplit({ body, image, label }: Props) {
  if (!body) {
    return null;
  }

  // First paragraph is the large lead, the rest flows into two columns.
  const [lead, ...rest] = body
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <div className="about-story">
      <p className="about-story-label">{label}</p>
      <div>
        <p className="about-story-lead">{lead}</p>
        {image ? (
          <MediaImage
            className="about-story-image"
            media={image}
            sizes="(min-width: 960px) 46rem, 100vw"
          />
        ) : null}
        {rest.length > 0 ? (
          <div className="about-story-columns">
            {rest.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
