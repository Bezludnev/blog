import type { Metadata } from "next";

import { AboutBanner } from "@/components/about/about-banner";
import { AboutHero } from "@/components/about/about-hero";
import { OutsideWork } from "@/components/about/outside-work";
import { Reveal } from "@/components/about/reveal";
import { StorySplit } from "@/components/about/story-split";
import { StrengthsAntiBio } from "@/components/about/strengths-anti-bio";
import { ValuesSplit } from "@/components/about/values-split";
import { ArrowLink } from "@/components/arrow-link";
import { PostCard } from "@/components/post-card";
import { SiteHeader } from "@/components/site-header";
import { getRecentPostsForCards } from "@/lib/posts";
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
  const [settings, posts] = await Promise.all([
    getSiteSettings(),
    getRecentPostsForCards(3),
  ]);

  const name = getSiteName(settings);
  const bioLong = getBioLong(settings);
  const howIWork = getHowIWork(settings);
  const strengths = getStrengths(settings);
  const notForMe = getNotForMe(settings);
  const focusAreas = getFocusAreas(settings);
  const currentFocus = getCurrentFocus(settings);
  const lookingFor = getLookingFor(settings);
  const personal = getPersonal(settings);

  return (
    <div className="site-page">
      <SiteHeader />
      <main className="site-main" data-page>
        <AboutHero
          bio={getSiteBio(settings)}
          headline={getSiteHeadline(settings)}
          name={name}
          portrait={getPortrait(settings)}
        />
        <Reveal as="section" className="about-section" id="about-me">
          <AboutBanner
            eyebrow={getBannerEyebrow(settings)}
            heading={getBannerHeading(settings)}
            image={getBannerImage(settings)}
          />
        </Reveal>
        {bioLong ? (
          <Reveal as="section" className="about-section">
            <StorySplit
              body={bioLong}
              image={getStoryImage(settings)}
              label="How I got here."
            />
          </Reveal>
        ) : null}
        {howIWork.length > 0 ? (
          <Reveal as="section" className="about-section">
            <ValuesSplit
              heading="Here's how I work."
              image={personal?.photos[0] ?? null}
              items={howIWork}
            />
          </Reveal>
        ) : null}
        {strengths.length > 0 || notForMe.length > 0 ? (
          <Reveal as="section" className="about-section">
            <StrengthsAntiBio notForMe={notForMe} strengths={strengths} />
          </Reveal>
        ) : null}
        {currentFocus || lookingFor ? (
          <Reveal as="section" className="about-section">
            <div className="home-band">
              <div className="home-split">
                <h2 className="page-title">What I&apos;m focused on now.</h2>
                <div>
                  {currentFocus ? (
                    <p className="page-lede">{currentFocus}</p>
                  ) : null}
                  {focusAreas.length > 0 ? (
                    <div className="tag-row mt-8 gap-3">
                      {focusAreas.map((label) => (
                        <span
                          className="tag-pill bg-[var(--site-background)]"
                          key={label}
                        >
                          {label}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
              {lookingFor ? (
                <>
                  <hr className="home-band-rule" />
                  <div className="home-split items-center">
                    <p className="page-lede-lg">{lookingFor}</p>
                    <ArrowLink href="/contact">Get in touch</ArrowLink>
                  </div>
                </>
              ) : null}
            </div>
          </Reveal>
        ) : null}
        {personal ? (
          <Reveal as="section" className="about-section">
            <OutsideWork
              body={personal.body}
              heading={personal.heading}
              photos={personal.photos}
            />
          </Reveal>
        ) : null}
        {posts.length > 0 ? (
          <Reveal as="section" className="about-section">
            <div className="section-header">
              <h2 className="page-title">Have a look at my writing.</h2>
              <ArrowLink href="/blog">See the full blog</ArrowLink>
            </div>
            <div className="post-grid">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </Reveal>
        ) : null}
      </main>
    </div>
  );
}
