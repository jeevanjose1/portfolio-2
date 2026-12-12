import { ArrowDown, ArrowUpRight, Minus, Plus } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { Portrait } from "@/features/about/components/portrait";

const introduction = [
  {
    title: "What I build",
    description:
      "Responsive web and mobile applications with React, Next.js, and React Native. My projects span industrial dashboards, community platforms, and booking workflows.",
  },
  {
    title: "How I work",
    description:
      "I turn requirements into usable interfaces, connect them to APIs, and work with designers and backend teams to deliver and maintain features.",
  },
  {
    title: "My background",
    description:
      "I studied animation and graphic design before moving into development. That training informs how I approach layout, movement, and interaction.",
  },
];

export function Hero() {
  const { availability, name, location, experienceYears, role } = siteConfig;

  return (
    <section className="hero-section" aria-labelledby="hero-role">
      <div className="shell masthead">
        <div className="masthead-lead">
          <p className="masthead-greeting">Hi, I’m {name}.</p>
          <h1 id="hero-role" className="masthead-name">
            {role}
          </h1>
          <div className="masthead-links">
            <a className="primary-link" href="#work">
              View projects <ArrowDown size={15} aria-hidden />
            </a>
            <a className="text-link" href="#contact">
              Get in touch <ArrowUpRight size={15} aria-hidden />
            </a>
          </div>
        </div>

        <Portrait className="masthead-portrait" />

        <div className="masthead-details" aria-label="About my work">
          {introduction.map(({ title, description }, index) => (
            <details key={title} name="intro" open={index === 0}>
              <summary>
                {title}
                <Plus className="intro-open-icon" size={16} aria-hidden />
                <Minus className="intro-close-icon" size={16} aria-hidden />
              </summary>
              <p>{description}</p>
            </details>
          ))}
        </div>
      </div>
      <div className="shell masthead-meta">
        <p>
          {location} <span aria-hidden="true">·</span> {experienceYears} years
          of experience
        </p>
        {availability && (
          <p className="masthead-availability">{availability}</p>
        )}
      </div>
    </section>
  );
}
