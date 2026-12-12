const education = [
  {
    title: "BA, Animation and Graphic Design",
    institution: "Yeldo Mar Baselios College",
    year: "2016–2019",
  },
  {
    title: "MERN Stack Development",
    institution: "Techmindz",
    year: "2021",
  },
  {
    title: "Certified IT Infrastructure and Cyber SOC Analyst",
    institution: "Redteam Hacker Academy",
    year: "2020",
  },
] as const;

export function EducationSection() {
  return (
    <section id="education" className="shell profile-section education-section">
      <h2 className="eyebrow profile-kicker">Education and certifications</h2>
      <ul className="education-list">
        {education.map(({ title, institution, year }) => (
          <li className="education-entry" data-reveal key={title}>
            <h3>{title}</h3>
            <p>{institution}</p>
            <p className="eyebrow education-year">{year}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
