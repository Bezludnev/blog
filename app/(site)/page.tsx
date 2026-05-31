import type { Metadata } from "next";
import Link from "next/link";

import { CuratedLinkCard } from "@/components/curated-link-card";
import { PostCard } from "@/components/post-card";
import { ProjectCard } from "@/components/project-card";
import { SiteHeader } from "@/components/site-header";
import { getRecentPublishedCuratedLinks } from "@/lib/curated-links";
import { getRecentPublishedPostsForFeed } from "@/lib/posts";
import { getFeaturedProjects } from "@/lib/projects";
import { canonicalUrl } from "@/lib/seo";
import { getStartHere } from "@/lib/start-here";
import {
  getFocusAreas,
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

function SectionHeader({
  href,
  title,
}: {
  href: string;
  title: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <h2 className="card-title">{title}</h2>
      <Link
        className="text-link section-view-link"
        href={href}
      >
        View all
      </Link>
    </div>
  );
}

export default async function Home() {
  const [settings, posts, projects, curatedLinks, startHereGroups] =
    await Promise.all([
      getSiteSettings(),
      getRecentPublishedPostsForFeed(3),
      getFeaturedProjects(3),
      getRecentPublishedCuratedLinks(3),
      getStartHere(),
    ]);
  const siteName = getSiteName(settings);
  const headline = getSiteHeadline(settings);
  const bio = getSiteBio(settings);
  const focusAreas = getFocusAreas(settings);
  const startHerePreviewGroups = startHereGroups.slice(0, 2);

  return (
    <div className="site-page">
      <SiteHeader />
      <main className="site-main-home" data-page>
        <p className="page-eyebrow">{siteName}</p>
        <h1 className="page-title mt-4 max-w-3xl sm:text-5xl">
          {headline}
        </h1>
        {focusAreas.length > 0 ? (
          <ul className="focus-areas mt-6">
            {focusAreas.map((area) => (
              <li className="focus-area-chip" key={area}>
                {area}
              </li>
            ))}
          </ul>
        ) : null}
        <p className="page-lede-lg mt-6 max-w-2xl">{bio}</p>
        <div className="action-row mt-10">
          <Link className="action-link action-primary" href="/start-here">
            Start here
          </Link>
          <Link className="action-link action-secondary" href="/blog">
            Read the writing
          </Link>
        </div>
        {startHerePreviewGroups.length > 0 ? (
          <section className="mt-16">
            <SectionHeader href="/start-here" title="Best places to start" />
            <div className="list-panel mt-6">
              {startHerePreviewGroups.map((group) => (
                <article className="card-item" key={group.title}>
                  <h3 className="profile-section-title">{group.title}</h3>
                  {group.description ? (
                    <p className="muted-copy mt-3">{group.description}</p>
                  ) : null}
                  <ul className="mt-4 space-y-3">
                    {group.items.slice(0, 3).map((item) => (
                      <li key={`${item.href}-${item.note}`}>
                        <Link className="text-link" href={item.href}>
                          {item.title}
                        </Link>
                        <span className="muted-copy"> - {item.note}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        ) : null}
        <section className="mt-16">
          <SectionHeader href="/blog" title="Recent writing" />
          {posts.length > 0 ? (
            <div className="list-panel mt-6">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <p className="empty-state mt-6">
              No published posts yet.
            </p>
          )}
        </section>
        <section className="mt-16">
          <SectionHeader href="/projects" title="Featured projects" />
          {projects.length > 0 ? (
            <div className="list-panel mt-6">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <p className="empty-state mt-6">
              No featured projects yet.
            </p>
          )}
        </section>
        <section className="mt-16">
          <SectionHeader href="/notes" title="From Notes" />
          {curatedLinks.length > 0 ? (
            <div className="list-panel mt-6">
              {curatedLinks.map((item) => (
                <CuratedLinkCard item={item} key={item.id} />
              ))}
            </div>
          ) : (
            <p className="empty-state mt-6">
              No curated links published yet.
            </p>
          )}
        </section>
      </main>
    </div>
  );
}
