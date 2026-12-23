const education = [
  {
    period: "2021 — 2025",
    course: "B.Tech (IT)",
    institute: "CSPIT, CHARUSAT",
    result: "9.18 CGPA till 6th semester",
  },
  {
    period: "2019 — 2020",
    course: "HSC",
    institute: "P.P. Savani, Surat",
    result: "86%",
  },
];

const experience = [
  {
    company: "Company A.I.",
    role: "Software Development Engineer Intern",
    period: "July 2024 — January 2025",
    duration: "6 months",
    mark: "A",
    tone: "company-blue",
  },
  {
    company: "Company B",
    role: "UI/UX Designer Intern",
    period: "October 2023 — February 2024",
    duration: "4 months",
    mark: "B",
    tone: "company-charcoal",
  },
  {
    company: "Company C",
    role: "Flutter Developer Intern",
    period: "May 2023 — June 2023",
    duration: "2 months",
    mark: "C",
    tone: "company-indigo",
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
              <h2>{item.course} from {item.institute}</h2>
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
              <div
                className={`company-mark ${item.tone}`}
                aria-hidden="true"
              >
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
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}