import type { Metadata } from "next";

import { ArrowLink } from "@/components/arrow-link";
import { getStack, ProjectCard, ProjectVisual } from "@/components/project-card";
import { ProjectLinks } from "@/components/project-links";
import { RichText } from "@/components/rich-text";
import { SiteHeader } from "@/components/site-header";
import { getMediaUrl } from "@/lib/media";
import { getPublishedProjectBySlug, getPublishedProjects } from "@/lib/projects";
import { canonicalUrl } from "@/lib/seo";

type Args = {
  params: Promise<{
    slug: string;
  }>;
};

export const revalidate = 3600;

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublishedProjectBySlug(slug);
  const coverUrl = getMediaUrl(project.coverImage);
  const url = canonicalUrl(`/projects/${project.slug}`);

  return {
    title: project.seoTitle || project.title,
    description: project.seoDescription || project.summary,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: project.seoTitle || project.title,
      description: project.seoDescription || project.summary,
      images: coverUrl ? [{ url: coverUrl }] : undefined,
      url,
    },
  };
}

export default async function ProjectPage({ params }: Args) {
  const { slug } = await params;
  const [project, allProjects] = await Promise.all([
    getPublishedProjectBySlug(slug),
    getPublishedProjects(),
  ]);
  const stack = getStack(project);
  const moreProjects = allProjects
    .filter((item) => item.slug !== project.slug)
    .slice(0, 2);

  return (
    <div className="site-page">
      <SiteHeader />
      <main className="site-main-detail" data-page>
        <article className="blog-detail-shell">
          <header className="blog-detail-hero">
            <ArrowLink className="text-lg" direction="left" href="/projects">
              Back to projects
            </ArrowLink>
            <h1 className="page-title mt-14 lg:text-5xl lg:leading-[1.2]">
              {project.title}
            </h1>
            <p className="page-lede-lg mt-6">{project.summary}</p>
            <ProjectLinks
              demoUrl={project.demoUrl}
              repositoryUrl={project.repositoryUrl}
            />
          </header>
          <ProjectVisual
            className="project-detail-visual"
            priority
            project={project}
            sizes="(min-width: 1440px) 1152px, 100vw"
          />
          <div className="blog-detail-content">
            <RichText content={project.description} />
            {stack.length > 0 ? (
              <div className="blog-detail-footer">
                <div className="tag-row gap-3">
                  {stack.map((item) => (
                    <span className="tag-pill" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </article>
        {moreProjects.length > 0 ? (
          <section className="pt-[clamp(6rem,12vw,12.5rem)]">
            <div className="section-header">
              <h2 className="page-title">
                <span className="block">Keep exploring.</span>
                <span className="muted-copy block">More things I&apos;ve built.</span>
              </h2>
              <ArrowLink href="/projects">See all projects</ArrowLink>
            </div>
            <div className="project-grid">
              {moreProjects.map((item) => (
                <ProjectCard key={item.id} project={item} />
              ))}
            </div>
          </section>
        ) : null}
      </main>
    </div>
  );
}
