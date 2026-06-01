import type { Metadata } from "next";

import { MediaImage } from "@/components/media-image";
import { AboutHero } from "@/components/about/about-hero";
import { HowIWork } from "@/components/about/how-i-work";
import { OnThisPage } from "@/components/about/on-this-page";
import { OutsideWork } from "@/components/about/outside-work";
import { Reveal } from "@/components/about/reveal";
import { SelectedList } from "@/components/about/selected-list";
import { StrengthsAntiBio } from "@/components/about/strengths-anti-bio";
import { SiteHeader } from "@/components/site-header";
import { SocialLinks } from "@/components/social-links";
import { getFeaturedProjects } from "@/lib/projects";
import { getRecentPublishedPostsForFeed } from "@/lib/posts";
import { canonicalUrl } from "@/lib/seo";
import {
  getHighlights,
  getPersonal,
  getProfileSections,
  getBioLong,
  getCurrentFocus,
  getFocusAreas,
  getHowIWork,
  getLookingFor,
  getNotForMe,
  getPersonal,
  getPortrait,
  getSiteBio,
  getSiteHeadline,
  getSiteName,
  getSiteSeoDefaults,
  getSiteName,
  getSiteSettings,
  getStrengths,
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
  const [settings, projects, posts] = await Promise.all([
    getSiteSettings(),
    getFeaturedProjects(4),
    getRecentPublishedPostsForFeed(4),
  ]);

  const name = getSiteName(settings);
  const headline = getSiteHeadline(settings);
  const bio = getSiteBio(settings);
  const profileSections = getProfileSections(settings);
  const highlights = getHighlights(settings);
  const personal = getPersonal(settings);
  const portrait = getPortrait(settings);
  const focusAreas = getFocusAreas(settings);
  const currentFocus = getCurrentFocus(settings);
  const bio = getBioLong(settings) ?? getSiteBio(settings);
  const howIWork = getHowIWork(settings);
  const strengths = getStrengths(settings);
  const notForMe = getNotForMe(settings);
  const lookingFor = getLookingFor(settings);
  const personal = getPersonal(settings);

  const projectItems = projects.map((project) => ({
    description: project.summary,
    href: `/projects/${project.slug}`,
    title: project.title,
  }));
  const postItems = posts.map((post) => ({
    description: post.excerpt,
    href: `/blog/${post.slug}`,
    title: post.title,
  }));

  const hasStrengths = strengths.length > 0 || notForMe.length > 0;
  const sections = [
    bio ? { id: "intro", label: "About" } : null,
    howIWork.length > 0 ? { id: "how-i-work", label: "How I work" } : null,
    hasStrengths ? { id: "strengths", label: "Strengths" } : null,
    projectItems.length > 0
      ? { id: "projects", label: "Selected projects" }
      : null,
    postItems.length > 0 ? { id: "writing", label: "Selected writing" } : null,
    lookingFor ? { id: "looking-for", label: "What I'm looking for" } : null,
    personal ? { id: "outside", label: "Outside work" } : null,
  ].filter((section): section is { id: string; label: string } =>
    section !== null,
  );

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
        <AboutHero
          currentFocus={currentFocus}
          focusAreas={focusAreas}
          headline={headline}
          name={name}
          portrait={portrait}
        />
        <div className="about-grid">
          <OnThisPage items={sections} />
          <div>
            {bio ? (
              <Reveal as="section" id="intro">
                <h2 className="about-section-title">About</h2>
                <p className="about-section-body whitespace-pre-line">{bio}</p>
              </Reveal>
            ) : null}
            {howIWork.length > 0 ? (
              <Reveal as="section" className="about-section" id="how-i-work">
                <HowIWork items={howIWork} />
              </Reveal>
            ) : null}
            {hasStrengths ? (
              <Reveal as="section" className="about-section" id="strengths">
                <StrengthsAntiBio notForMe={notForMe} strengths={strengths} />
              </Reveal>
            ) : null}
            {projectItems.length > 0 ? (
              <Reveal as="section" className="about-section" id="projects">
                <SelectedList
                  href="/projects"
                  items={projectItems}
                  title="Selected projects"
                  viewAllLabel="All projects"
                />
              </Reveal>
            ) : null}
            {postItems.length > 0 ? (
              <Reveal as="section" className="about-section" id="writing">
                <SelectedList
                  href="/blog"
                  items={postItems}
                  title="Selected writing"
                  viewAllLabel="All writing"
                />
              </Reveal>
            ) : null}
            {lookingFor ? (
              <Reveal as="section" className="about-section" id="looking-for">
                <h2 className="about-section-title">What I&apos;m looking for</h2>
                <p className="about-section-body whitespace-pre-line">
                  {lookingFor}
                </p>
              </Reveal>
            ) : null}
          </div>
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
        {personal ? (
          <Reveal as="section" id="outside">
            <OutsideWork
              body={personal.body}
              heading={personal.heading}
              photos={personal.photos}
            />
          </Reveal>
        ) : null}
        <div className="content-panel mt-10">
          <SocialLinks links={settings.socialLinks} />
        </div>
      </main>
    </div>
  );
}
