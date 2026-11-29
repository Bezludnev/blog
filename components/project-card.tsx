import Link from "next/link";

import { getMediaUrl } from "@/lib/media";

import { MediaImage } from "./media-image";
import type { Project } from "../payload-types";

function getStack(project: Project) {
  return (project.stack || [])
    .map((item) => item.name)
    .filter((name): name is string => Boolean(name));
}

export function ProjectCard({ project }: { project: Project }) {
  const stack = getStack(project);
  const href = `/projects/${project.slug}`;

  return (
    <article className="project-card">
      <div className="project-card-visual">
        <div className="project-card-panel">
          {getMediaUrl(project.coverImage) ? (
            <MediaImage
              className="absolute inset-0"
              media={project.coverImage}
              sizes="(min-width: 1024px) 480px, 100vw"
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
      <div className="project-card-body">
        <div>
          <h3 className="project-card-title">{project.title}</h3>
          <p className="project-card-summary">{project.summary}</p>
        </div>
        <Link
          aria-label={`View project ${project.title}`}
          className="project-card-link"
          href={href}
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
