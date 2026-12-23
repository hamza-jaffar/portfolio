import {
  ArrowUpRight,
  Code2,
  Database,
  Layers3,
  Mail,
  Palette,
  Smartphone,
} from "lucide-react";

const services = [
  {
    title: "Web Front-End Development",
    description:
      "Responsive, accessible React and Next.js interfaces built for speed.",
    icon: Code2,
    tone: "blue",
  },
  {
    title: "UI/UX Designing",
    description:
      "Clear user journeys and thoughtful visual systems for every screen.",
    icon: Palette,
    tone: "pink",
  },
  {
    title: "Back-End Development",
    description:
      "Reliable APIs and data-driven apps with Node.js and modern databases.",
    icon: Database,
    tone: "violet",
  },
  {
    title: "Flutter App Development",
    description:
      "Cross-platform Flutter apps with smooth interactions and clean code.",
    icon: Smartphone,
    tone: "purple",
  },
];

const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Express",
  "MongoDB",
  "Flutter",
  "Figma",
];

export default function Home() {
  return (
    <div className="portfolio-content">
      <section className="page-section about-section" id="about">
        <h1>About</h1>
        <div className="intro-copy">
          <p>
            I&apos;m a <strong>passionate tech enthusiast</strong> focused on
            <strong> web and app development</strong>, currently pursuing a
            B.Tech in Information Technology. I enjoy building useful digital
            experiences with modern tools.
          </p>
          <p>
            I bring together <strong>full-stack development</strong>,
            thoughtful UI/UX, and clean, accessible interfaces to turn ideas
            into reliable products.
          </p>
          <p>
            I value collaboration, continuous learning, and creating solutions
            that make a difference.
          </p>
        </div>

        <div className="section-heading">
          <span className="section-heading-icon">
            <Layers3 size={18} aria-hidden="true" />
          </span>
          <h2>What I Do</h2>
        </div>
        <div className="service-grid">
          {services.map(({ title, description, icon: Icon, tone }) => (
            <article className="service-card" key={title}>
              <div className={`service-art art-${tone}`}>
                <Icon size={34} strokeWidth={1.6} aria-hidden="true" />
                <span className="art-sparkle" aria-hidden="true">
                  ✦
                </span>
              </div>
              <div className="service-copy">
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="page-section" id="experience">
        <p className="eyebrow">MY JOURNEY</p>
        <h2>Experience &amp; Education</h2>
        <div className="timeline">
          <article className="timeline-item">
            <span className="timeline-dot" aria-hidden="true" />
            <div>
              <h3>B.Tech in Information Technology</h3>
              <p className="timeline-meta">Undergraduate studies · 2022 — Present</p>
              <p>
                Building a strong foundation in software engineering, data
                structures, and application development.
              </p>
            </div>
          </article>
          <article className="timeline-item">
            <span className="timeline-dot" aria-hidden="true" />
            <div>
              <h3>Independent Developer</h3>
              <p className="timeline-meta">Web &amp; mobile projects · 2023 — Present</p>
              <p>
                Designing and developing full-stack web apps and cross-platform
                mobile experiences while growing my practical skills.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="page-section" id="projects">
        <p className="eyebrow">SELECTED WORK</p>
        <h2>Projects</h2>
        <div className="project-grid">
          <article className="project-card project-card-one">
            <div className="project-visual">
              <Code2 size={32} aria-hidden="true" />
            </div>
            <div className="project-copy">
              <span className="project-type">WEB APPLICATION</span>
              <h3>Personal Portfolio</h3>
              <p>A responsive home for my work, skills, and story.</p>
            </div>
            <ArrowUpRight className="project-arrow" size={18} aria-hidden="true" />
          </article>
          <article className="project-card project-card-two">
            <div className="project-visual">
              <Smartphone size={32} aria-hidden="true" />
            </div>
            <div className="project-copy">
              <span className="project-type">MOBILE APP</span>
              <h3>Everyday Planner</h3>
              <p>A simple Flutter concept for staying organized.</p>
            </div>
            <ArrowUpRight className="project-arrow" size={18} aria-hidden="true" />
          </article>
        </div>
      </section>

      <section className="page-section" id="skills">
        <p className="eyebrow">TOOLS OF THE TRADE</p>
        <h2>Skills</h2>
        <p className="section-lead">
          A growing toolkit for designing, building, and shipping digital
          products.
        </p>
        <div className="skill-list">
          {skills.map((skill) => (
            <span className="skill-chip" key={skill}>
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section className="page-section contact-section" id="contact">
        <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
        <h2>Let&apos;s work together</h2>
        <p className="section-lead">
          I&apos;m always open to a good conversation, new ideas, and
          opportunities to create something useful.
        </p>
        <a className="contact-button" href="mailto:hello@example.com">
          <Mail size={17} aria-hidden="true" />
          Say hello
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </section>
    </div>
  );
}
