import { ChevronDown } from "lucide-react";

import { experience } from "../data/experience";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="shell profile-section experience-section"
      aria-labelledby="journey-title"
    >
      <header className="experience-header" data-reveal>
        <h2 id="journey-title" className="profile-heading">
          Journey
        </h2>
      </header>
      <ol className="experience-list" role="list">
        {experience.map(({ company, role, start, end, responsibilities }) => (
          <li key={company} className="experience-entry" data-reveal>
            <details className="experience-details">
              <summary className="experience-summary">
                <span className="experience-identity">
                  <strong>{company}</strong>
                  <span>{role}</span>
                </span>
                <span className="experience-date">
                  <time dateTime={start.iso}>{start.label}</time>
                  {" – "}
                  <time dateTime={end.iso}>{end.label}</time>
                </span>
                <ChevronDown
                  className="experience-chevron"
                  aria-hidden="true"
                  size={17}
                  strokeWidth={1.5}
                />
              </summary>
              <ul className="experience-responsibilities">
                {responsibilities.map((responsibility) => (
                  <li key={responsibility}>{responsibility}</li>
                ))}
              </ul>
            </details>
          </li>
        ))}
      </ol>
    </section>
  );
}
