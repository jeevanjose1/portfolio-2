"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Blocks,
  Database,
  MousePointer2,
  Workflow,
} from "lucide-react";
import type { Project } from "@/features/projects/data/projects";
import { revealOnScroll } from "@/shared/motion/site-motion";
import { ProjectArtwork } from "@/features/projects/components/project-artwork";
import { DotArrow } from "./dot-arrow";

const presentation: Record<
  string,
  { title: string; tags: string[]; features: { title: string; text: string }[] }
> = {
  flexicut: {
    title: "Flexicut. Industrial monitoring and operational data.",
    tags: ["AI & Data", "Web applications"],
    features: [
      {
        title: "Centralised monitoring",
        text: "A single dashboard for checking the status of machines across the factory.",
      },
      {
        title: "Data visualisation",
        text: "React interfaces for reading current machine activity and exploring production trends.",
      },
      {
        title: "Conversational queries",
        text: "A conversational interface using LangGraph and OpenAI for operational questions.",
      },
      {
        title: "API integration",
        text: "FastAPI integration connecting the frontend to production and machine readings.",
      },
    ],
  },
  forumias: {
    title: "ForumIAS. An offline-first learning community.",
    tags: ["Web applications", "Community"],
    features: [
      {
        title: "Offline-first architecture",
        text: "An experience designed for intermittent connectivity and low-end devices.",
      },
      {
        title: "Community features",
        text: "Posts, threads and community channels for UPSC aspirants to learn together.",
      },
      {
        title: "Real-time messaging",
        text: "Messaging and API integrations that keep community interactions up to date.",
      },
      {
        title: "UI and state management",
        text: "Responsive React screens with shadcn/ui and TanStack Query for server state.",
      },
    ],
  },
  otaxi: {
    title: "Otaxi. Web-based ride booking and trip management.",
    tags: ["Web applications", "Booking"],
    features: [
      {
        title: "Location search",
        text: "Search and map-based selection for pickup and destination, powered by Google Maps.",
      },
      {
        title: "Booking workflow",
        text: "A React booking workflow that brings ride requests and trip management together.",
      },
      {
        title: "Trip status",
        text: "Booking and ride status presented within the same browser experience.",
      },
      {
        title: "Responsive interfaces",
        text: "Responsive layouts built with Ant Design and Tailwind CSS.",
      },
    ],
  },
};
const featureIcons = [Blocks, MousePointer2, Workflow, Database];

export function ReferenceProjects({
  projects,
  standalone = false,
}: {
  projects: readonly Project[];
  standalone?: boolean;
}) {
  const [deckIndex, setDeckIndex] = useState(0);
  const root = useRef<HTMLElement>(null);
  const deck = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const direction = useRef(1);
  const previousHeight = useRef(0);
  const shown = projects.slice(deckIndex, deckIndex + 1);

  const { contextSafe } = useGSAP(
    () => {
      const container = deck.current;
      const article = container?.querySelector("article");
      if (!container || !article) return;
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const height = previousHeight.current;
        previousHeight.current = 0;
        if (!height) {
          return revealOnScroll(
            article.querySelectorAll<HTMLElement>(
              ".reference-project-heading > *, .reference-project-media, .reference-project-summary, .reference-project-features",
            ),
          );
        }

        const compact = window.matchMedia("(max-width: 767px)").matches;
        const offset = direction.current * (compact ? 12 : 22);
        const select = gsap.utils.selector(article);
        const transition = gsap.timeline({
          defaults: {
            duration: compact ? 0.4 : 0.55,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
        });
        transition
          .fromTo(
            container,
            { height },
            {
              height: article.offsetHeight,
              ease: "power2.inOut",
              duration: compact ? 0.34 : 0.44,
              clearProps: "height",
            },
            0,
          )
          .from(
            select(".reference-project-heading > *"),
            {
              opacity: 0,
              x: offset,
              stagger: 0.045,
            },
            0,
          )
          .from(
            select(".reference-project-media"),
            {
              opacity: 0,
              x: offset * 0.65,
            },
            0.035,
          )
          .from(
            select(".reference-screenshot"),
            {
              scale: 0.965,
              x: offset,
              opacity: 0,
            },
            0.065,
          )
          .from(
            select(
              ".reference-project-summary, .project-feature-label, .reference-project-features",
            ),
            {
              opacity: 0,
              y: 12,
              stagger: 0.035,
            },
            0.065,
          )
          .from(
            ".project-deck-count strong",
            {
              y: direction.current * 6,
              opacity: 0,
              duration: 0.28,
            },
            0,
          );
      });
      busy.current = false;
      return () => media.revert();
    },
    { scope: root, dependencies: [deckIndex], revertOnUpdate: true },
  );

  function goTo(next: number, fromBottom: boolean) {
    contextSafe(() => {
      if (
        busy.current ||
        next < 0 ||
        next >= projects.length ||
        next === deckIndex
      )
        return;
      const article = deck.current?.querySelector("article");
      direction.current = next > deckIndex ? 1 : -1;
      if (fromBottom) {
        const heading = root.current?.querySelector<HTMLElement>(
          ".reference-section-heading",
        );
        heading?.focus({ preventScroll: true });
        root.current?.scrollIntoView({ block: "start" });
      }
      if (
        !article ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        setDeckIndex(next);
        return;
      }
      busy.current = true;
      previousHeight.current =
        deck.current?.offsetHeight ?? article.offsetHeight;
      gsap.to(article, {
        opacity: 0,
        x: -direction.current * 10,
        duration: 0.16,
        ease: "power2.in",
        onComplete: () => setDeckIndex(next),
      });
    })();
  }

  const controls = (position: "Top" | "Bottom") => (
    <div
      className="project-deck-navigation"
      role="group"
      aria-label={`${position} project navigation`}
    >
      <span className="project-deck-count">
        <strong>{String(deckIndex + 1).padStart(2, "0")}</strong>
        <span>/ {String(projects.length).padStart(2, "0")}</span>
      </span>
      <button
        type="button"
        aria-label="Previous project"
        disabled={deckIndex === 0}
        onClick={() => goTo(deckIndex - 1, position === "Bottom")}
      >
        <ArrowLeft size={18} />
      </button>
      <button
        type="button"
        aria-label="Next project"
        disabled={deckIndex === projects.length - 1}
        onClick={() => goTo(deckIndex + 1, position === "Bottom")}
      >
        <ArrowRight size={18} />
      </button>
    </div>
  );
  const Heading = standalone ? "h1" : "h2";
  return (
    <section
      ref={root}
      id="work"
      className={`reference-frame reference-work ${standalone ? "reference-standalone" : ""}`}
    >
      <header className="reference-section-heading" tabIndex={-1}>
        <Heading>Selected work</Heading>
        <p className="section-introduction">
          Projects spanning industrial operations, education and transportation.
        </p>
        {controls("Top")}
        <p className="sr-only" role="status" aria-live="polite">
          Project {deckIndex + 1} of {projects.length}:{" "}
          {projects[deckIndex]?.name}
        </p>
      </header>
      <div
        className="reference-projects view-deck animated-project-deck"
        ref={deck}
      >
        {shown.map((project) => {
          const detail = presentation[project.slug];
          return (
            <article
              className="reference-project"
              key={project.slug}
              aria-labelledby={`showcase-${project.slug}`}
            >
              <header className="reference-project-heading">
                <h3 id={`showcase-${project.slug}`}>
                  {detail?.title || project.name}
                </h3>
                <ul>
                  {detail?.tags.map((tag) => (
                    <li key={tag}>
                      #{tag.replaceAll(" ", "").replaceAll("&", "and")}
                    </li>
                  ))}
                </ul>
              </header>
              <div className="reference-project-content">
                <div className="reference-project-pair">
                  <div className="reference-project-media">
                    {project.media.cover ? (
                      <>
                        <div className="project-preview-bar" aria-hidden="true">
                          <span>
                            <i />
                            <i />
                            <i />
                          </span>
                          <span>{project.name} / Product preview</span>
                        </div>
                        <div className="reference-screenshot">
                          <Image
                            src={project.media.cover.src}
                            alt={project.media.cover.alt}
                            fill
                            sizes="(min-width:1024px) 560px, 90vw"
                          />
                        </div>
                      </>
                    ) : (
                      <div className="reference-screenshot project-illustration">
                        <ProjectArtwork slug={project.slug} />
                      </div>
                    )}
                    <div className="reference-media-caption">
                      <strong>{project.name}</strong>
                      <div>
                        <span>{project.category}</span>
                        <span>{project.company}</span>
                      </div>
                    </div>
                  </div>
                  <div className="reference-project-summary">
                    <div className="project-overview">
                      <span className="content-label">Overview</span>
                      <p>{project.summary}</p>
                    </div>
                    <dl className="project-key-details">
                      <div>
                        <dt>My role</dt>
                        <dd>{project.role}</dd>
                      </div>
                      <div>
                        <dt>Team</dt>
                        <dd>{project.company}</dd>
                      </div>
                    </dl>
                    <div className="project-contribution">
                      <span className="content-label">My contribution</span>
                      <p>{project.contribution}</p>
                    </div>
                    <ul
                      className="project-technology"
                      aria-label={`${project.name} technologies`}
                    >
                      {project.stack.map((tool) => (
                        <li key={tool}>{tool}</li>
                      ))}
                    </ul>
                    <div className="project-summary-action">
                      <Link
                        className="dot-button"
                        href={`/work/${project.slug}`}
                        aria-label={`View case study for ${project.name}`}
                      >
                        <DotArrow />
                        <span>View case study</span>
                      </Link>
                    </div>
                  </div>
                </div>
                <p className="project-feature-label">
                  Implementation highlights
                </p>
                <ul className="reference-project-features">
                  {detail?.features.map(({ title, text }, i) => {
                    const Icon = featureIcons[i];
                    return (
                      <li key={title}>
                        <Icon size={24} strokeWidth={1.6} />
                        <div>
                          <h4>{title}</h4>
                          <p>{text}</p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
      <div className="project-deck-footer">
        <p>Browse selected projects</p>
        {controls("Bottom")}
      </div>
    </section>
  );
}
