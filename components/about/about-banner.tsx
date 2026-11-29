import type { Media } from "@/payload-types";

import { MediaImage } from "@/components/media-image";

type Props = {
  eyebrow: string;
  heading: string;
  image: Media | null;
};

export function AboutBanner({ eyebrow, heading, image }: Props) {
  return (
    <div className="about-banner">
      <div className="about-banner-frame">
        {image ? (
          <MediaImage
            className="about-banner-media"
            media={image}
            sizes="(min-width: 1440px) 1152px, 100vw"
          />
        ) : (
          <div className="about-banner-media about-banner-media--fallback" />
        )}
        <div className="about-banner-overlay">
          <p className="about-banner-eyebrow">{eyebrow}</p>
          <h2 className="about-banner-heading">{heading}</h2>
        </div>
      </div>
    </div>
  );
}
