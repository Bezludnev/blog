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
