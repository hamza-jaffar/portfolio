const skillGroups = [
  {
    title: "Development",
    skills: [
      { name: "Flutter", mark: "F", color: "#48b7e8" },
      { name: "Android", mark: "A", color: "#43bf78" },
      { name: "Firebase", mark: "FB", color: "#f7a922" },
      { name: "Node.js", mark: "N", color: "#6da84f" },
      { name: "React", mark: "R", color: "#28b9d1" },
      { name: "Express", mark: "EX", color: "#444444" },
      { name: "MongoDB", mark: "M", color: "#55a94d" },
      { name: "MySQL", mark: "SQL", color: "#3979a6" },
      { name: "Tailwind CSS", mark: "TW", color: "#30b6c7" },
      { name: "Bootstrap", mark: "B", color: "#8052c5" },
      { name: "Java", mark: "J", color: "#e68735" },
      { name: "C++", mark: "C++", color: "#3d74ac" },
    ],
  },
  {
    title: "Tools & Software",
    skills: [
      { name: "Figma", mark: "F", color: "#e45d77" },
      { name: "CorelDRAW", mark: "CD", color: "#46a35c" },
      { name: "Tableau", mark: "T", color: "#55a7ca" },
      { name: "Shopify", mark: "S", color: "#74a849" },
      { name: "WordPress", mark: "W", color: "#4b647b" },
      { name: "GitHub", mark: "GH", color: "#27272a" },
      { name: "Power BI", mark: "BI", color: "#d8a726" },
      { name: "Docker", mark: "D", color: "#3699c7" },
    ],
  },
];

export default function Skills() {
  return (
    <div className="portfolio-page skills-page">
      <h1 className="page-title">Skills</h1>
      {skillGroups.map((group) => (
        <section className="skill-group" key={group.title}>
          <h2 className="page-subtitle">{group.title}</h2>
          <ul className="skill-grid">
            {group.skills.map((skill) => (
              <li className="skill-item" key={skill.name}>
                <span
                  className="skill-mark"
                  style={{ color: skill.color }}
                  aria-hidden="true"
                >
                  {skill.mark}
                </span>
                <span className="skill-name">{skill.name}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
