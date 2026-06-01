import Image from "next/image";
import Link from "next/link";

import type { Media } from "@/payload-types";

import { MediaImage } from "@/components/media-image";

import { Parallax } from "./parallax";

type Props = {
  currentFocus: null | string;
  focusAreas: string[];
  headline: string;
  name: string;
  portrait: Media | null;
};

export function AboutHero({
  currentFocus,
  focusAreas,
  headline,
  name,
  portrait,
}: Props) {
  return (
    <section className="about-hero">
      <Parallax speed={6}>
        {portrait ? (
          <MediaImage
            className="about-portrait"
            media={portrait}
            priority
            sizes="(min-width: 720px) 192px, 144px"
          />
        ) : (
          <div className="about-portrait">
            <Image
              alt={name}
              className="object-cover"
              fill
              priority
              sizes="(min-width: 720px) 192px, 144px"
              src="/photo_author.png"
            />
          </div>
        )}
      </Parallax>
      <div>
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
      </div>
    </section>
  );
}
