import Image from "next/image";
import Link from "next/link";

import type { Media } from "@/payload-types";

import { MediaImage } from "@/components/media-image";

import { FloatCard } from "./float-card";
import { Parallax } from "./parallax";

type Props = {
  currentFocus: null | string;
  focusAreas: string[];
  headline: string;
  lookingFor: null | string;
  name: string;
  portrait: Media | null;
};

export function AboutHero({
  currentFocus,
  focusAreas,
  headline,
  lookingFor,
  name,
  portrait,
}: Props) {
  return (
    <FloatCard className="about-hero" lift={4}>
      <div className="about-hero-text">
        <p className="about-eyebrow">About</p>
        <h2 className="about-hero-name">Hi, I&apos;m {name}</h2>
        <p className="about-hero-headline">{headline}</p>
        {focusAreas.length > 0 ? (
          <div className="about-chips">
            {focusAreas.map((label) => (
              <span className="tag-pill" key={label}>
                {label}
              </span>
            ))}
          </div>
        ) : null}
        {currentFocus ? (
          <div>
            <span className="about-now">Now · {currentFocus}</span>
          </div>
        ) : null}
        <div className="about-hero-actions">
          <Link className="action-link action-primary" href="/projects">
            View projects
          </Link>
          <Link className="action-link action-secondary" href="/contact">
            Contact
          </Link>
        </div>
        {lookingFor ? <p className="about-hero-looking">{lookingFor}</p> : null}
      </div>
      <Parallax speed={6}>
        {portrait ? (
          <MediaImage
            className="about-portrait"
            media={portrait}
            priority
            sizes="(min-width: 720px) 220px, 160px"
          />
        ) : (
          <div className="about-portrait">
            <Image
              alt={name}
              className="object-cover"
              fill
              priority
              sizes="(min-width: 720px) 220px, 160px"
              src="/photo_author.png"
            />
          </div>
        )}
      </Parallax>
    </FloatCard>
  );
}
