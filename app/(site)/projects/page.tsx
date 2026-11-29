import type { Metadata } from "next";

import { ArrowLink } from "@/components/arrow-link";
import { WorkbenchIllustration } from "@/components/illustrations";
import { ProjectCard } from "@/components/project-card";
import { SiteHeader } from "@/components/site-header";
import { getPublishedProjects } from "@/lib/projects";
import { canonicalUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Projects | Personal Engineering Blog",
  description: "Selected engineering projects from the author.",
  alternates: {
    canonical: canonicalUrl("/projects"),
  },
  openGraph: {
    title: "Projects | Personal Engineering Blog",
    description: "Selected engineering projects from the author.",
    url: canonicalUrl("/projects"),
  },
};

export const revalidate = 3600;

export default async function ProjectsPage() {
  const projects = await getPublishedProjects();
  // With an odd count the first card goes full width so the rest pair up.
  const featuredId = projects.length % 2 === 1 ? projects[0].id : null;

  return (
    <div className="site-page">
      <SiteHeader />
      <main className="site-main" data-page>
        <section className="home-split items-center">
          <div>
            <h1 className="page-title">Projects I&apos;ve built and shipped.</h1>
            <p className="page-lede mt-4">
              Selected work, experiments, and engineering case studies.
            </p>
            {projects.length > 0 ? (
              <ArrowLink className="mt-14" direction="down" href="#projects">
                See the projects
              </ArrowLink>
            ) : null}
          </div>
          <div className="pop mx-auto w-full max-w-[32rem]">
            <WorkbenchIllustration />
          </div>
        </section>
        <section className="scroll-mt-10 pt-24" id="projects">
          {projects.length > 0 ? (
            <div className="project-grid">
              {projects.map((project) => (
                <ProjectCard
                  featured={project.id === featuredId}
                  key={project.id}
                  project={project}
                />
              ))}
            </div>
          ) : (
            <p className="empty-state">No published projects yet.</p>
          )}
        </section>
      </main>
    </div>
  );
}
