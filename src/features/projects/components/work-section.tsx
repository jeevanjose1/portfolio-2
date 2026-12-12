import { ArrowUpRight, Images, List } from "lucide-react";
import Link from "next/link";
import { projects } from "../data/projects";
import { ArchiveNavigation } from "./archive-navigation";
import { ProjectCover } from "./project-cover";
import { ProjectFacts } from "./project-facts";

const archiveItems = projects.map(({ slug, name, index }) => ({
  slug,
  name,
  index,
}));

const views = [
  { value: "showcase", label: "Showcase", Icon: Images },
  { value: "index", label: "Index", Icon: List },
] as const;

export function WorkSection({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  const ProjectTitle = standalone ? "h2" : "h3";
  const projectsId = standalone ? "archive-projects" : "selected-projects";

  return (
    <section
      className={`shell work-index ${standalone ? "archive-page" : ""}`}
      id="work"
      aria-labelledby="work-title"
    >
      <header className="index-heading">
        <Heading id="work-title">Selected projects</Heading>
        <div className="work-heading-actions">
          <fieldset className="project-view">
            <legend className="sr-only">Project view</legend>
            {views.map(({ value, label, Icon }) => (
              <label key={value}>
                <input
                  aria-controls={projectsId}
                  className="sr-only"
                  defaultChecked={value === "showcase"}
                  name={`${projectsId}-view`}
                  type="radio"
                  value={value}
                />
                <span>
                  <Icon aria-hidden size={15} strokeWidth={1.6} />
                  {label}
                </span>
              </label>
            ))}
          </fieldset>
          {!standalone && (
            <Link href="/work" className="text-link">
              All projects <ArrowUpRight size={15} aria-hidden />
            </Link>
          )}
        </div>
      </header>
      {standalone && <ArchiveNavigation items={archiveItems} />}
      <ol className="project-spreads" id={projectsId} role="list">
        {projects.map((project) => (
          <li
            key={project.slug}
            id={`project-${project.slug}`}
            className="spread"
          >
            <article aria-labelledby={`title-${project.slug}`}>
              <header className="spread-heading">
                <div className="spread-identity">
                  <span className="spread-number" aria-hidden="true">
                    {project.index}
                  </span>
                  <p className="spread-kicker">{project.category}</p>
                  <ProjectTitle id={`title-${project.slug}`} data-reveal>
                    {project.name}
                  </ProjectTitle>
                </div>
                <div className="spread-intro">
                  <p>{project.summary}</p>
                  <Link
                    href={`/work/${project.slug}`}
                    className="text-link"
                    aria-label={`Read case study about ${project.name}`}
                  >
                    Read case study <ArrowUpRight size={15} aria-hidden />
                  </Link>
                </div>
              </header>
              <ProjectCover project={project} />
              <ProjectFacts project={project} />
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
