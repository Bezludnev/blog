import type { Metadata } from "next";
import Link from "next/link";

import { MediaImage } from "@/components/media-image";
import { SiteHeader } from "@/components/site-header";
import { SocialLinks } from "@/components/social-links";
import { canonicalUrl } from "@/lib/seo";
import {
  getHighlights,
  getPersonal,
  getProfileSections,
  getSiteBio,
  getSiteHeadline,
  getSiteName,
  getSiteSeoDefaults,
  getSiteSettings,
} from "@/lib/site-settings";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const siteName = getSiteName(settings);
  const seo = getSiteSeoDefaults(settings);
  const title = `About | ${siteName}`;

  return {
    title,
    description: seo.description,
    alternates: {
      canonical: canonicalUrl("/about"),
    },
    openGraph: {
      title,
      description: seo.description,
      url: canonicalUrl("/about"),
    },
  };
}

export const revalidate = 3600;

export default async function AboutPage() {
  const settings = await getSiteSettings();
  const headline = getSiteHeadline(settings);
  const bio = getSiteBio(settings);
  const profileSections = getProfileSections(settings);
  const highlights = getHighlights(settings);
  const personal = getPersonal(settings);

  return (
    <div className="site-page">
      <SiteHeader />
      <main className="site-main" data-page>
        <h1 className="page-title">About</h1>
        <p className="body-copy mt-4 max-w-3xl text-xl leading-8">
          {headline}
        </p>
        <div className="content-panel mt-8">
          <p className="muted-copy max-w-3xl whitespace-pre-line leading-8">
            {bio}
          </p>
          <SocialLinks links={settings.socialLinks} />
          {profileSections.length > 0 ? (
            <div className="mt-8 space-y-6">
              {profileSections.map((section) => (
                <section key={section.title}>
                  <h2 className="profile-section-title">
                    {section.title}
                  </h2>
                  <p className="muted-copy mt-3 whitespace-pre-line leading-8">
                    {section.body}
                  </p>
                </section>
              ))}
            </div>
          ) : null}
          {highlights.length > 0 ? (
            <section className="mt-10">
              <h2 className="profile-section-title">Selected highlights</h2>
              <ul className="highlights-list mt-4 space-y-3">
                {highlights.map((highlight) => (
                  <li key={`${highlight.label}-${highlight.url ?? ""}`}>
                    {highlight.url ? (
                      <a
                        className="text-link"
                        href={highlight.url}
                        rel="noreferrer"
                        target="_blank"
                      >
                        {highlight.label}
                      </a>
                    ) : (
                      <span className="font-medium">{highlight.label}</span>
                    )}
                    {highlight.description ? (
                      <span className="muted-copy">
                        {" - "}
                        {highlight.description}
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
        {personal ? (
          <section className="mt-12">
            <h2 className="profile-section-title">
              {personal.heading ?? "Beyond engineering"}
            </h2>
            {personal.body ? (
              <p className="muted-copy mt-3 whitespace-pre-line leading-8">
                {personal.body}
              </p>
            ) : null}
            {personal.photos.length > 0 ? (
              <div className="personal-gallery mt-6">
                {personal.photos.map((photo) => (
                  <MediaImage
                    className="media-frame"
                    key={photo.id}
                    media={photo}
                    sizes="(min-width: 768px) 320px, 50vw"
                  />
                ))}
              </div>
            ) : null}
          </section>
        ) : null}
        <div className="action-row mt-10">
          <Link className="action-link action-primary" href="/projects">
            View projects
          </Link>
          <Link className="action-link action-secondary" href="/contact">
            Contact
          </Link>
        </div>
      </main>
    </div>
  );
}
