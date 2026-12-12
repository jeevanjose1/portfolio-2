import { experience } from "@/features/experience/data/experience";

export function EmployerStrip() {
  return (
    <section className="shell employer-strip" aria-labelledby="employer-title">
      <h2 id="employer-title">Worked with</h2>
      <ul role="list">
        {experience.map(({ company }) => (
          <li key={company}>{company}</li>
        ))}
      </ul>
    </section>
  );
}
