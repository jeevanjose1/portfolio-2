import Image from "next/image";
import { ProjectArtwork } from "./project-artwork";
import type { Project } from "../data/projects";

export function ProjectCover({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  const cover = project.media.cover;
  return (
    <figure className="project-figure">
      <div className="project-cover reveal-media">
        {cover ? (
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            loading={priority ? "eager" : "lazy"}
            sizes="(max-width: 1279px) 90vw, 1220px"
            className="project-cover__image"
          />
        ) : (
          <ProjectArtwork slug={project.slug} />
        )}
      </div>
      <figcaption>{cover?.caption || project.coverNote}</figcaption>
    </figure>
  );
}
