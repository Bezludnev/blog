import type { Metadata } from "next";

import { AboutBanner } from "@/components/about/about-banner";
import { AboutHero } from "@/components/about/about-hero";
import { OutsideWork } from "@/components/about/outside-work";
import { Reveal } from "@/components/about/reveal";
import {
  SelectedWork,
  type SelectedWorkItem,
} from "@/components/about/selected-work";
import { StorySplit } from "@/components/about/story-split";
import { ValuesSplit } from "@/components/about/values-split";
import { SiteHeader } from "@/components/site-header";
import { SocialLinks } from "@/components/social-links";
import { isMedia } from "@/lib/media";
import { getRecentPostsForCards } from "@/lib/posts";
import { getFeaturedProjects } from "@/lib/projects";
import { canonicalUrl } from "@/lib/seo";
import {
  getBannerEyebrow,
  getBannerHeading,
  getBannerImage,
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
  getStoryImage,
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
    getFeaturedProjects(2),
    getRecentPostsForCards(2),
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

  const bannerImage = getBannerImage(settings);
  const bannerEyebrow = getBannerEyebrow(settings);
  const bannerHeading = getBannerHeading(settings);
  const storyImage = getStoryImage(settings);

  const projectCard = (p: (typeof projects)[number]): SelectedWorkItem => ({
    coverImage: isMedia(p.coverImage) ? p.coverImage : null,
    href: `/projects/${p.slug}`,
    kind: "project",
    title: p.title,
  });
  const postCard = (p: (typeof posts)[number]): SelectedWorkItem => ({
    coverImage: isMedia(p.coverImage) ? p.coverImage : null,
    href: `/blog/${p.slug}`,
    kind: "post",
    title: p.title,
  });

  const selectedWork: SelectedWorkItem[] = [];
  if (projects[0]) selectedWork.push(projectCard(projects[0]));
  if (posts[0]) selectedWork.push(postCard(posts[0]));
  if (selectedWork.length < 2 && projects[1])
    selectedWork.push(projectCard(projects[1]));
  if (selectedWork.length < 2 && posts[1])
    selectedWork.push(postCard(posts[1]));

  return (
    <div className="site-page">
      <SiteHeader />
      <main className="site-main" data-page>
        <h1 className="page-title">About</h1>
        <AboutHero
          currentFocus={currentFocus}
          focusAreas={focusAreas}
          headline={headline}
          lookingFor={lookingFor}
          name={name}
          portrait={portrait}
        />
        <Reveal as="section" className="about-section">
          <AboutBanner
            eyebrow={bannerEyebrow}
            heading={bannerHeading}
            image={bannerImage}
          />
        </Reveal>
        <Reveal as="section" className="about-section">
          <StorySplit body={bio} image={storyImage} label="My story" />
        </Reveal>
        <Reveal as="section" className="about-section">
          <ValuesSplit
            heading="What I value"
            image={personal?.photos[0] ?? null}
            items={howIWork}
            notForMe={notForMe}
            strengths={strengths}
          />
        </Reveal>
        <Reveal as="section" className="about-section">
          <SelectedWork items={selectedWork} />
        </Reveal>
        {personal ? (
          <Reveal as="section" className="about-section">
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
