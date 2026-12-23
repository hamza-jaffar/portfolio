const education = [
  {
    period: "Present",
    course: "BS Software Engineering (BSSE)",
    institute: "Virtual University of Pakistan",
    result: "Currently Enrolled",
  },
  {
    period: "Completed",
    course: "Intermediate in Computer Science (ICS)",
    institute: "Govt. Jinnah Islamia College",
    result: "80%",
  },
];

const experience = [
  // {
  //   company: "Degvora",
  //   role: "Founder & Full-Stack Developer",
  //   period: "2026 — Present",
  //   duration: "Independent Software Development",
  //   description:
  //     "Building software products from concept through planning, full-stack development, and ongoing improvement.",
  //   mark: "D",
  //   tone: "company-indigo",
  // },
  {
    company: "Creative Zone",
    role: "Full-Stack Web Developer",
    period: "March 2025 — January 2026",
    duration: "10 months",
    description:
      "Designed and developed full-stack web applications, implemented responsive user interfaces, integrated REST APIs, managed database operations, and built backend functionality to deliver reliable and user-focused web solutions.",
    mark: "C",
    tone: "company-blue",
  },
];

export default function Experience() {
  return (
    <div className="portfolio-page experience-page">
      <section className="resume-section">
        <h1 className="page-title">Education</h1>
        <div className="education-grid">
          {education.map((item) => (
            <article className="education-card" key={item.course}>
              <p className="education-period">{item.period}</p>
              <h2>
                {item.course} from {item.institute}
              </h2>
              <p>{item.result}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="resume-section experience-list-section">
        <h2 className="page-subtitle">Experience</h2>
        <div className="experience-list">
          {experience.map((item) => (
            <article className="experience-card" key={item.company}>
              <div className={`company-mark ${item.tone}`} aria-hidden="true">
                {item.mark}
              </div>
              <div className="experience-copy">
                <p>
                  <strong>Company:</strong> {item.company}
                </p>
                <p>
                  <strong>Role:</strong> {item.role}
                </p>
                <p>
                  <strong>Duration:</strong> {item.period} ({item.duration})
                </p>
                <p className="experience-description">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
