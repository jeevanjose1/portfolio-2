const capabilities = [
  {
    category: "Frontend",
    tools: ["React", "Next.js", "Vite", "JavaScript", "TypeScript"],
  },
  {
    category: "State and data",
    tools: ["Redux Toolkit", "Zustand", "TanStack Query"],
  },
  {
    category: "UI and styling",
    tools: ["Tailwind CSS", "Ant Design", "shadcn/ui", "Material UI"],
  },
  { category: "Mobile", tools: ["React Native"] },
  {
    category: "Backend and databases",
    tools: ["Node.js", "NestJS", "Python", "FastAPI", "PostgreSQL"],
  },
  { category: "DevOps", tools: ["Git", "GitLab CI/CD", "Docker"] },
  {
    category: "Generative AI",
    tools: [
      "LLMs",
      "RAG",
      "AI agents",
      "tool calling",
      "LangChain",
      "LangGraph",
    ],
  },
] as const;

export function SkillsSection() {
  return (
    <section
      id="capabilities"
      className="shell profile-section capabilities-section"
      aria-labelledby="stack-title"
    >
      <header className="capabilities-heading" data-reveal>
        <h2 id="stack-title" className="profile-heading">
          Stack
        </h2>
      </header>
      <dl className="capabilities-list">
        {capabilities.map(({ category, tools }) => (
          <div className="capabilities-entry" data-reveal key={category}>
            <dt>{category}</dt>
            <dd>
              <ul role="list">
                {tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
