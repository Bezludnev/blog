import type { Metadata } from "next";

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
            {personal ? (
              <Reveal as="section" className="about-section" id="outside">
                <OutsideWork
                  body={personal.body}
                  heading={personal.heading}
                  photos={personal.photos}
                />
              </Reveal>
            ) : null}
          </div>
        </div>
        <div className="content-panel mt-10">
          <SocialLinks links={settings.socialLinks} />
        </div>
      </main>
    </div>
  );
}
