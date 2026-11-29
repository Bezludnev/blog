import Link from "next/link";

import { getMediaUrl } from "@/lib/media";
import { cn } from "@/lib/utils";

import { MediaImage } from "./media-image";
import type { Project } from "../payload-types";

export function getStack(project: Project) {
  return (project.stack || [])
    .map((item) => item.name)
    .filter((name): name is string => Boolean(name));
}

type VisualProps = {
  className?: string;
  priority?: boolean;
  project: Project;
  sizes: string;
};

// Graph-paper panel with the cover (or a monogram) and the stack written vertically.
export function ProjectVisual({ className, priority, project, sizes }: VisualProps) {
  const stack = getStack(project);

  return (
    <div className={cn("project-card-visual", className)}>
      <div className="project-card-panel">
        {getMediaUrl(project.coverImage) ? (
          <MediaImage
            className="absolute inset-0"
            media={project.coverImage}
            priority={priority}
            sizes={sizes}
          />
        ) : (
          <span aria-hidden="true" className="project-card-monogram">
            {project.title.charAt(0)}
          </span>
        )}
      </div>
      {stack.length > 0 ? (
        <span className="project-card-stack">{stack.join(" · ")}</span>
      ) : null}
    </div>
  );
}

export function ProjectCard({
  featured = false,
  project,
}: {
  featured?: boolean;
  project: Project;
}) {
  return (
    <article className={cn("project-card", featured && "project-card--featured")}>
      <ProjectVisual
        project={project}
        sizes={featured ? "(min-width: 1024px) 680px, 100vw" : "(min-width: 1024px) 480px, 100vw"}
      />
      <div className="project-card-body">
        <div>
          <h3 className="project-card-title">{project.title}</h3>
          <p className="project-card-summary">{project.summary}</p>
        </div>
        <Link
          aria-label={`View project ${project.title}`}
          className="project-card-link"
          href={`/projects/${project.slug}`}
        >
          View project
          <svg
            aria-hidden="true"
            fill="none"
            height="16"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            width="16"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
      </div>
    </article>
  );
}
