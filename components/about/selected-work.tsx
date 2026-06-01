import Link from "next/link";

import type { Media } from "@/payload-types";

import { MediaImage } from "@/components/media-image";

import { FloatCard } from "./float-card";

export type SelectedWorkItem = {
  coverImage: Media | null;
  href: string;
  kind: "post" | "project";
  title: string;
};

type Props = {
  items: SelectedWorkItem[];
};

const KIND_LABEL: Record<SelectedWorkItem["kind"], string> = {
  post: "Writing",
  project: "Project",
};

export function SelectedWork({ items }: Props) {
  if (items.length === 0) {
    return null;
  }
  return (
    <section className="about-selected">
      <div className="about-selected-head">
        <h2 className="about-section-title">Selected work</h2>
        <Link className="about-selected-viewall" href="/projects">
          See all →
        </Link>
      </div>
      <div className="about-selected-grid">
        {items.map((item) => (
          <FloatCard as="article" className="about-selected-card" key={item.href}>
            <Link className="about-selected-link" href={item.href}>
              {item.coverImage ? (
                <MediaImage
                  className="about-selected-cover"
                  media={item.coverImage}
                  sizes="(min-width: 720px) 22rem, 100vw"
                />
              ) : (
                <span className="about-selected-cover about-selected-cover--fallback" />
              )}
              <span className="about-selected-meta">
                <span className="about-selected-kind">
                  {KIND_LABEL[item.kind]}
                </span>
                <span className="about-selected-title">{item.title}</span>
              </span>
            </Link>
          </FloatCard>
        ))}
      </div>
    </section>
  );
}
