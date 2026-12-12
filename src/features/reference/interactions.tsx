"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";

const intros = [
  {
    title: "I’m Jeevan Jose",
    text: "A full stack developer with four years of experience delivering web and mobile applications, backend services and AI integrations. Based in Kerala, India.",
  },
  {
    title: "From interface to backend",
    text: "I develop responsive interfaces, integrate APIs and build application services for industrial, education and transportation platforms.",
  },
  {
    title: "Engineering with a design perspective",
    text: "My background in animation and graphic design informs how I approach usability, visual hierarchy and interaction in software.",
  },
];

export function HeroIntroduction() {
  const [active, setActive] = useState(0);
  return (
    <div className="reference-intro">
      {intros.map((item, i) => (
        <div key={item.title}>
          <button
            type="button"
            aria-expanded={active === i}
            aria-controls={`intro-panel-${i}`}
            onClick={() => setActive(active === i ? -1 : i)}
          >
            {item.title}
          </button>
          <div
            className={`reference-intro-panel ${active === i ? "is-open" : ""}`}
            id={`intro-panel-${i}`}
            aria-hidden={active !== i}
          >
            <p>{item.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function RoleTitle() {
  return (
    <h1 className="reference-role">
      <span>Full Stack</span> <span>Developer</span>
    </h1>
  );
}

const sections = [
  { id: "home", label: "Home" },
  { id: "work", label: "Work" },
  { id: "about", label: "About me" },
  { id: "stack", label: "My stack" },
];
export function SectionRail() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const update = () => {
      let current = "home";
      for (const { id } of sections) {
        const element = document.getElementById(id);
        if (
          element &&
          element.getBoundingClientRect().top <= innerHeight * 0.45
        )
          current = id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <nav className="section-rail" aria-label="Sections on this page">
      {sections.map(({ id, label }) => (
        <a
          key={id}
          href={`#${id}`}
          aria-label={label}
          aria-current={active === id ? "location" : undefined}
        >
          <i />
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}

export function FloatingContact() {
  return (
    <a href="#contact" className="floating-contact" aria-label="Contact Jeevan">
      <MessageCircle size={19} />
    </a>
  );
}
