import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site.config";
import type { Project } from "../data/projects";
import { ProjectCover } from "./project-cover";
import { ProjectFacts } from "./project-facts";

function ProjectMedia({ project }: { project: Project }) {
  const { screenshots, recording } = project.media;

  if (!screenshots.length && !recording) return null;

  return (
    <section aria-labelledby="project-media-title" className="case-media">
      <header className="case-section-heading" data-reveal>
        <h2 id="project-media-title">Screenshots and demos</h2>
      </header>
      {screenshots.length > 0 && (
        <div className="case-media__gallery">
          {screenshots.map((image) => (
            <figure className="case-media__image" key={image.src}>
              <div className="reveal-media">
                <Image
                  alt={image.alt}
                  height={image.height ?? 900}
                  sizes="(max-width: 767px) 92vw, (max-width: 1199px) 76vw, 1190px"
                  src={image.src}
                  width={image.width ?? 1600}
                />
              </div>
              {image.caption && <figcaption>{image.caption}</figcaption>}
            </figure>
          ))}
        </div>
      )}
      {recording && (
        <figure className="case-media__recording">
          <video
            aria-label={recording.caption}
            controls
            playsInline
            poster={recording.poster}
            preload="none"
            src={recording.src}
          >
            {recording.captionsSrc && (
              <track
                default
                kind="captions"
                label="English"
                src={recording.captionsSrc}
                srcLang="en"
              />
            )}
          </video>
          <figcaption>{recording.caption}</figcaption>
        </figure>
      )}
    </section>
  );
}

export function ProjectCaseStudy({
  project,
  nextProject,
}: {
  project: Project;
  nextProject: Project;
}) {
  const projectUrl = siteConfig.domain
    ? new URL(`/work/${project.slug}`, siteConfig.domain).href
    : undefined;

  const projectData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${project.name} case study`,
    description: project.summary,
    url: projectUrl,
    author: {
      "@type": "Person",
      name: siteConfig.name,
    },
    about: {
      "@type": "WebApplication",
      name: project.name,
      applicationCategory: project.category,
    },
  };

  return (
    <article className="shell case-study">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectData).replace(/</g, "\\u003c"),
        }}
      />
      <header className="case-hero">
        <Link className="text-link case-back" href="/work">
          <ArrowLeft aria-hidden="true" size={16} /> All work
        </Link>
        <div className="case-hero__intro">
          <div>
            <p className="spread-kicker">{project.category}</p>
            <h1>{project.name}</h1>
          </div>
          <p>{project.summary}</p>
        </div>
      </header>
      <ProjectCover project={project} priority />
      <ProjectFacts project={project} />
      <section
        aria-labelledby="case-overview-title"
        className="case-overview case-split"
      >
        <header className="case-section-heading" data-reveal>
          <h2 id="case-overview-title">Project overview</h2>
        </header>
        <div className="case-copy" data-reveal>
          <section>
            <h3>The problem</h3>
            <p>{project.context}</p>
          </section>
          <section>
            <h3>The solution</h3>
            <p>{project.solution}</p>
          </section>
          <section>
            <h3>My role at {project.company}</h3>
            <p>{project.contribution}</p>
          </section>
        </div>
      </section>
      {project.slug === "forumias" && <ProjectMedia project={project} />}
      <section
        aria-labelledby="case-implementation-title"
        className="case-implementation"
      >
        <header className="case-section-heading" data-reveal>
          <h2 id="case-implementation-title">Technical implementation</h2>
        </header>
        <div className="case-implementation__columns">
          <section className="case-list" data-reveal>
            <h3>Technical approach</h3>
            <ul>
              {project.focus.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section className="case-list" data-reveal>
            <h3>Key features</h3>
            <ul>
              {project.features.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>
      </section>
      {project.slug !== "forumias" && <ProjectMedia project={project} />}
      <section
        aria-labelledby="case-outcome-title"
        className="case-outcome case-split"
      >
        <header className="case-section-heading" data-reveal>
          <h2 id="case-outcome-title">Project outcome</h2>
        </header>
        <p data-reveal>{project.outcome}</p>
      </section>
      <footer className="case-next">
        <Link className="case-next__link" href={`/work/${nextProject.slug}`}>
          <span>
            <span className="case-next__label">Next project</span>
            <span className="case-next__title">{nextProject.name}</span>
          </span>
          <ArrowUpRight aria-hidden="true" className="case-next__arrow" />
        </Link>
      </footer>
    </article>
  );
}
