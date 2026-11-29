import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";

import { ArrowLink } from "@/components/arrow-link";
import { HomeTabs } from "@/components/home-tabs";
import { LayersIllustration } from "@/components/illustrations";
import { MediaImage } from "@/components/media-image";
import { PostCard } from "@/components/post-card";
import { ProjectCard } from "@/components/project-card";
import { SiteHeader } from "@/components/site-header";
import { getRecentPublishedCuratedLinks } from "@/lib/curated-links";
import {
  getCuratedLinkTypeLabel,
  isCuratedLinkType,
} from "@/lib/curated-link-utils";
import { getRecentPostsForCards } from "@/lib/posts";
import { getFeaturedProjects } from "@/lib/projects";
import { canonicalUrl } from "@/lib/seo";
import {
  getPortrait,
  getSiteBio,
  getSiteHeadline,
  getSiteName,
  getSiteSeoDefaults,
  getSiteSettings,
} from "@/lib/site-settings";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const name = getSiteName(settings);
  const seo = getSiteSeoDefaults(settings);

  return {
    title: name,
    description: seo.description,
    alternates: {
      canonical: canonicalUrl("/"),
    },
    openGraph: {
      title: name,
      description: seo.description,
      url: canonicalUrl("/"),
    },
  };
}

export const revalidate = 3600;

const BAND_QUESTION = "Inherited a system nobody can explain?";
const BAND_ANSWER =
  "You're in the right place. I write about how systems fail, how to make them boring again, and the tools that help.";

function SectionHeader({
  href,
  linkLabel,
  subtitle,
  title,
}: {
  href: string;
  linkLabel: string;
  subtitle: string;
  title: string;
}) {
  return (
    <div className="section-header">
      <h2 className="page-title">
        <span className="block">{title}</span>
        <span className="muted-copy block">{subtitle}</span>
      </h2>
      <ArrowLink href={href}>{linkLabel}</ArrowLink>
    </div>
  );
}

export default async function Home() {
  const [settings, posts, projects, curatedLinks] = await Promise.all([
    getSiteSettings(),
    getRecentPostsForCards(3),
    getFeaturedProjects(2),
    getRecentPublishedCuratedLinks(2),
  ]);
  const siteName = getSiteName(settings);
  const firstName = siteName.split(" ")[0];
  const headline = getSiteHeadline(settings);
  const bio = getSiteBio(settings);
  const portrait = getPortrait(settings);

  return (
    <div className="site-page">
      <SiteHeader />
      <main className="site-main-home" data-page>
        <section className="home-hero">
          <div className="home-hero-copy">
            <h1 className="page-title">{headline}</h1>
            <div className="mt-14 flex flex-col items-start gap-4">
              <Link
                className="action-link action-link-lg action-primary"
                href="/start-here"
              >
                Start here
              </Link>
              <Link
                className="action-link action-link-lg action-secondary"
                href="/blog"
              >
                Read the writing
              </Link>
            </div>
            <ArrowLink className="mt-18" direction="down" href="#intro">
              Learn more about {firstName}
            </ArrowLink>
          </div>
          <div className="home-hero-art pop">
            <LayersIllustration />
          </div>
        </section>

        <section className="home-section home-split" id="intro">
          {portrait ? (
            <MediaImage
              className="media-frame max-w-[23rem]"
              media={portrait}
              sizes="368px"
            />
          ) : null}
          <div className="max-w-3xl">
            <h2 className="page-title">Hi, I&apos;m {siteName}.</h2>
            <p className="page-lede-lg mt-10">{bio}</p>
            <ArrowLink className="mt-16" href="/about">
              Learn more about me
            </ArrowLink>
          </div>
        </section>

        <section className="home-band-wrap">
          <div className="home-band">
            <div className="home-split">
              <h2 className="page-title">{BAND_QUESTION}</h2>
              <p className="page-lede">{BAND_ANSWER}</p>
            </div>
            <hr className="home-band-rule" />
            <HomeTabs />
          </div>
        </section>

        <section className="home-section">
          <SectionHeader
            href="/blog"
            linkLabel="See the full blog"
            subtitle="Essays and case studies from real work."
            title="Recent writing"
          />
          {posts.length > 0 ? (
            <div className="post-grid">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <p className="empty-state">No published posts yet.</p>
          )}
        </section>

        <section className="home-section">
          <SectionHeader
            href="/projects"
            linkLabel="See all projects"
            subtitle="Small, sharp tools that earned their keep."
            title="Featured projects"
          />
          {projects.length > 0 ? (
            <div className="project-grid">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <p className="empty-state">No featured projects yet.</p>
          )}
        </section>

        <section className="home-section home-split items-center">
          <div>
            <h2 className="page-title">
              Things I read that you might want to read too.
            </h2>
            <p className="page-lede-lg mt-8">
              Papers, repos and articles, each with a line on why it stuck.
            </p>
            <ArrowLink className="mt-12" href="/notes">
              Browse all notes
            </ArrowLink>
          </div>
          {curatedLinks.length > 0 ? (
            <div className="note-bubbles">
              {curatedLinks.map((item) => {
                const type = isCuratedLinkType(item.type) ? item.type : "other";

                return (
                  <Fragment key={item.id}>
                    <a
                      className="note-bubble-link not-first:mt-6"
                      href={item.url}
                      rel="noreferrer"
                      target="_blank"
                    >
                      <span className="flex min-w-0 flex-col gap-1">
                        <span className="muted-copy text-[0.9375rem]">
                          {[item.source, getCuratedLinkTypeLabel(type)]
                            .filter(Boolean)
                            .join(" · ")}
                        </span>
                        <span className="text-[1.375rem] font-medium">
                          {item.title}
                        </span>
                      </span>
                      <svg
                        aria-hidden="true"
                        className="shrink-0"
                        fill="none"
                        height="20"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        width="20"
                      >
                        <path d="M7 17 17 7M8 7h9v9" />
                      </svg>
                    </a>
                    {item.note ? (
                      <p className="note-bubble-reply">{item.note}</p>
                    ) : null}
                  </Fragment>
                );
              })}
            </div>
          ) : (
            <p className="empty-state">No curated links published yet.</p>
          )}
        </section>
      </main>
    </div>
  );
}
