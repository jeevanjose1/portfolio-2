import { ArrowDown, UserRound } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { experience } from "@/features/experience/data/experience";
import { projects } from "@/features/projects/data/projects";
import {
  FloatingContact,
  HeroIntroduction,
  RoleTitle,
  SectionRail,
} from "./interactions";
import { ReferenceProjects } from "./projects";
import { InteractivePortrait } from "./interactive-portrait";
import { ReferenceAbout } from "./profile";
export { ReferenceAbout } from "./profile";

export function ReferenceHome() {
  return (
    <div className="reference-site">
      <SectionRail />
      <section className="reference-hero" id="home">
        <div className="reference-hero-lead">
          <RoleTitle />
          <div className="reference-hero-actions">
            <a href="#about" className="soft-button">
              About me
            </a>
            <a href="#work" className="soft-button work-button">
              See my work <ArrowDown size={16} aria-hidden />
            </a>
          </div>
          <p className="hero-details">
            {siteConfig.location}
            <span>{siteConfig.availability}</span>
          </p>
        </div>
        {siteConfig.portrait ? (
          <InteractivePortrait portrait={siteConfig.portrait} />
        ) : (
          <div className="reference-portrait">
            <div className="portrait-silhouette">
              <UserRound size={128} strokeWidth={0.6} />
              <span>Personal photo placeholder</span>
              <small>{siteConfig.name}</small>
            </div>
          </div>
        )}
        <HeroIntroduction />
      </section>
      <section className="reference-frame reference-employers">
        <div className="employer-heading">
          <h2>Professional experience</h2>
          <span>2022 — 2026</span>
        </div>
        <ul>
          {experience.map(({ company, role, start, end }) => (
            <li key={company}>
              <span>{company}</span>
              <small>{role}</small>
              <span className="employer-years">
                {start.iso.slice(0, 4)} — {end.iso.slice(0, 4)}
              </span>
            </li>
          ))}
        </ul>
      </section>
      <ReferenceProjects projects={projects} />
      <ReferenceAbout />
      <FloatingContact />
    </div>
  );
}
