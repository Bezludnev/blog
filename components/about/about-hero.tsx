import Image from "next/image";
import Link from "next/link";

import type { Media } from "@/payload-types";

import { ArrowLink } from "@/components/arrow-link";
import { MediaImage } from "@/components/media-image";

type Props = {
  bio: string;
  headline: string;
  name: string;
  portrait: Media | null;
};

const PORTRAIT_SIZES = "(min-width: 960px) 26rem, 100vw";

export function AboutHero({ bio, headline, name, portrait }: Props) {
  return (
    <section className="about-hero">
      <div className="about-hero-text">
        <h1 className="page-title">
          Hi, I&apos;m {name}. {headline}
        </h1>
        <p className="page-lede-lg mt-6">{bio}</p>
        <div className="about-hero-actions">
          <Link className="action-link action-primary" href="/projects">
            View projects
          </Link>
          <Link className="action-link action-secondary" href="/contact">
            Contact
          </Link>
        </div>
        <ArrowLink className="mt-16" direction="down" href="#about-me">
          Get to know more about me
        </ArrowLink>
      </div>
      {portrait ? (
        <MediaImage
          className="about-portrait pop"
          media={portrait}
          priority
          sizes={PORTRAIT_SIZES}
        />
      ) : (
        <div className="about-portrait pop">
          <Image
            alt={name}
            className="object-cover"
            fill
            priority
            sizes={PORTRAIT_SIZES}
            src="/photo_author.png"
          />
        </div>
      )}
    </section>
  );
}
