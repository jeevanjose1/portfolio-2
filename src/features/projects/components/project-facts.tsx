import type { Project } from "../data/projects";

export function ProjectFacts({ project }: { project: Project }) {
  return (
    <dl className="project-facts">
      <div>
        <dt>Company</dt>
        <dd>{project.company}</dd>
      </div>
      <div>
        <dt>Role</dt>
        <dd>{project.role}</dd>
      </div>
      <div>
        <dt>Stack</dt>
        <dd>{project.stack.join(" / ")}</dd>
      </div>
    </dl>
  );
}
