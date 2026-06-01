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
        <MediaImage className="about-banner-media" media={image} sizes="100vw" />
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
