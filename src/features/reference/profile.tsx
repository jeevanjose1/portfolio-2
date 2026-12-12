import Image from "next/image";
import { ArrowDownToLine, ArrowUpRight, Plus } from "lucide-react";
import { siteConfig } from "@/config/site.config";

const jobs = [
  {
    company: "Incluetech",
    role: "Software Engineer",
    period: "Aug 2025 — Aug 2026",
    description:
      "Developed web and mobile applications alongside Python and Node.js services. Contributed to chatbots, retrieval pipelines and AI agents, and supported the team through code reviews and mentoring.",
    tools: ["React / Next.js", "Python / Node.js", "AI workflows"],
  },
  {
    company: "Aurin IT",
    role: "Software Engineer",
    period: "Dec 2024 — Aug 2025",
    description:
      "Developed React and React Native applications, contributed to NestJS services, and maintained GitLab CI/CD pipelines. Worked directly with clients to clarify requirements and deliver technical solutions.",
    tools: ["React Native", "NestJS", "GitLab CI/CD"],
  },
  {
    company: "Metric Tree Labs",
    role: "Frontend Developer",
    period: "Dec 2022 — Dec 2024",
    description:
      "Developed and maintained React and Next.js applications with API and WebSocket integrations. Collaborated with design and backend teams on new features, issue resolution and application performance.",
    tools: ["React / Next.js", "API integration", "WebSockets"],
  },
];
const education = [
  { year: "2021", title: "MERN Stack Development", school: "Techmindz" },
  {
    year: "2020",
    title: "IT Infrastructure & Cyber SOC",
    school: "Redteam Hacker Academy",
  },
  {
    year: "2016 — 2019",
    title: "BA, Animation & Graphic Design",
    school: "Yeldo Mar Baselios College",
  },
];
const technologies = [
  {
    number: "01",
    title: "Frontend & mobile",
    description:
      "Responsive web and mobile interfaces, with structured state management.",
    tools: [
      "React",
      "Next.js",
      "TypeScript",
      "React Native",
      "Tailwind CSS",
      "TanStack Query",
    ],
  },
  {
    number: "02",
    title: "Backend & data",
    description:
      "Application services, API integrations and database-backed features.",
    tools: ["Node.js", "NestJS", "Python", "FastAPI", "PostgreSQL"],
  },
  {
    number: "03",
    title: "AI integrations",
    description:
      "Conversational interfaces, retrieval pipelines and agent workflows.",
    tools: ["LangChain", "LangGraph", "OpenAI", "RAG", "Tool calling"],
  },
  {
    number: "04",
    title: "Development & delivery",
    description:
      "Version control, containerisation and automated build and deployment pipelines.",
    tools: ["Git", "GitLab CI/CD", "Docker"],
  },
];
const questions = [
  {
    title: "What do you specialise in?",
    answer:
      "I specialise in full stack development with React, Next.js, Node.js and Python. My experience includes operational dashboards, community platforms, booking systems and AI integrations.",
  },
  { title: "Where are you based?", answer: "I’m based in Kerala, India." },
  {
    title: "Are you available for new opportunities?",
    answer:
      "I’m open to full stack development opportunities. Please email me with the role or project details, technical requirements and preferred working arrangement.",
  },
];

export function ReferenceAbout({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section
      id="about"
      className={`reference-frame profile-redesign ${standalone ? "reference-standalone" : ""}`}
    >
      <header className="profile-introduction">
        <p className="profile-overline">
          ABOUT / {siteConfig.name.toUpperCase()}
        </p>
        <div className="profile-introduction-grid">
          <div>
            <Heading>
              Full stack engineering.
              <br />
              <span>Grounded in design.</span>
            </Heading>
            <p className="profile-location">
              {siteConfig.location} <span>·</span> {siteConfig.experienceYears}{" "}
              years of experience
            </p>
          </div>
          <div className="profile-description">
            <p>
              I develop web and mobile applications across the stack, combining
              React and Next.js interfaces with Node.js and Python services.
            </p>
            <p>
              With a background in animation and graphic design, I bring
              attention to usability and visual detail alongside practical
              experience in application development.
            </p>
          </div>
        </div>
        <div className="profile-practice">
          <div>
            <span>01</span>
            <p>Web & mobile development</p>
          </div>
          <div>
            <span>02</span>
            <p>Backend services & APIs</p>
          </div>
          <div>
            <span>03</span>
            <p>AI integrations</p>
          </div>
        </div>
      </header>
      <div className="profile-personal">
        <div className="profile-subheading">
          <h3>Beyond work</h3>
          <p>
            Outside work, I enjoy drawing, films, astronomy and time with my
            cats.
          </p>
        </div>
        <div className="profile-photo-strip">
          {siteConfig.personalPhotos.slice(0, 3).map((photo, i) => (
            <figure key={photo.caption}>
              <div className="profile-photo-area" data-photo={!!photo.src}>
                <Image
                  src={photo.src || photo.illustration.src}
                  alt={photo.src ? photo.alt : photo.illustration.alt}
                  fill
                  sizes="(min-width:768px) 30vw, 85vw"
                />
              </div>
              <figcaption>
                <span>0{i + 1}</span>
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <section
        className="profile-editorial-section"
        id="journey"
        aria-labelledby="profile-experience-title"
      >
        <div className="profile-section-label">
          <p className="profile-overline">PROFESSIONAL BACKGROUND</p>
          <h3 id="profile-experience-title">Experience</h3>
          <p>
            Experience delivering applications with product, design and
            engineering teams.
          </p>
        </div>
        <div className="profile-job-list">
          {jobs.map((job) => (
            <article className="profile-job" key={job.company}>
              <div className="profile-job-top">
                <h4>{job.company}</h4>
                <span>{job.period}</span>
              </div>
              <p className="profile-job-role">{job.role}</p>
              <p className="profile-job-description">{job.description}</p>
              <ul aria-label={`Technologies at ${job.company}`}>
                {job.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <section
        className="profile-editorial-section profile-education"
        aria-labelledby="profile-education-title"
      >
        <div className="profile-section-label">
          <p className="profile-overline">FOUNDATIONS</p>
          <h3 id="profile-education-title">
            Education
            <br />& training
          </h3>
        </div>
        <div className="profile-education-list">
          {education.map((item) => (
            <div key={item.title}>
              <span>{item.year}</span>
              <div>
                <h4>{item.title}</h4>
                <p>{item.school}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section
        className="profile-editorial-section profile-tools"
        id="stack"
        aria-labelledby="profile-stack-title"
      >
        <div className="profile-section-label">
          <p className="profile-overline">TECHNICAL EXPERTISE</p>
          <h3 id="profile-stack-title">Technical skills</h3>
          <p>
            Technologies I use across interfaces, application services, data and
            delivery.
          </p>
        </div>
        <div className="profile-tool-groups">
          {technologies.map((group) => (
            <div className="profile-tool-group" key={group.title}>
              <div className="profile-tool-title">
                <span>{group.number}</span>
                <h4>{group.title}</h4>
              </div>
              <p>{group.description}</p>
              <ul>
                {group.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <section
        className="profile-editorial-section profile-faq"
        aria-labelledby="profile-faq-title"
      >
        <div className="profile-section-label">
          <p className="profile-overline">AVAILABILITY & FOCUS</p>
          <h3 id="profile-faq-title">Working together</h3>
        </div>
        <div className="profile-questions">
          {questions.map((item) => (
            <details key={item.title} name="profile-faq">
              <summary>
                {item.title}
                <Plus size={18} aria-hidden />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
      <div className="profile-resume">
        <div>
          <p className="profile-overline">LET’S CONNECT</p>
          <h3>Discuss an opportunity</h3>
          <p>
            Available for full stack development roles and project enquiries.
          </p>
        </div>
        <div className="profile-resume-actions">
          <a className="soft-button raised" href={`mailto:${siteConfig.email}`}>
            Get in touch <ArrowUpRight size={16} />
          </a>
          {siteConfig.resumeUrl ? (
            <a
              className="profile-download"
              href={siteConfig.resumeUrl}
              download
            >
              Download résumé <ArrowDownToLine size={16} />
            </a>
          ) : (
            <span className="profile-resume-placeholder">
              <ArrowDownToLine size={15} /> Résumé coming soon
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
