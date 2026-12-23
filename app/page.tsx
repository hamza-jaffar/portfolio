import { Bot, Code2, Cpu, Database } from "lucide-react";

const services = [
  {
    title: "Full-Stack Web Development",
    description:
      "Designing and developing modern, responsive web applications with React, Next.js, Laravel, and other technologies, combining intuitive interfaces with reliable functionality.",
    icon: Code2,
    tone: "blue",
  },
  {
    title: "Backend & API Development",
    description:
      "Building robust backend systems, RESTful APIs, authentication, database architectures, and business logic using Laravel, NestJS, Express.js, FastAPI, and Spring Boot.",
    icon: Database,
    tone: "pink",
  },
  {
    title: "Software & Systems Development",
    description:
      "Developing standalone software and exploring system-level programming with Rust, focusing on performance, efficient data management, and well-structured architecture.",
    icon: Cpu,
    tone: "violet",
  },
  {
    title: "AI Integration & Automation",
    description:
      "Integrating AI models and intelligent automation into applications to streamline workflows, enhance functionality, and solve practical problems.",
    icon: Bot,
    tone: "purple",
  },
];

export default function Home() {
  return (
    <div className="portfolio-page home-page">
      <h1 className="page-title">About</h1>
      <div className="home-copy">
        <p>
          I&apos;m a <strong>Full-Stack Developer</strong> focused on building
          modern web applications, scalable back-end systems, and intuitive
          digital experiences. I enjoy transforming ideas into practical
          solutions through thoughtful architecture and clean, maintainable
          code.
        </p>

        <p>
          My experience spans{" "}
          <strong>
            Laravel, React, Next.js, Node.js, NestJS, ExpressJS, Rust.
          </strong>
          , along with modern databases, REST APIs, and development tools. I
          work across the entire development stack, choosing the right
          technologies to solve problems and build reliable products.
        </p>

        <p>
          Beyond development, I&apos;m interested in{" "}
          <strong>
            system architecture, AI integration, and emerging technologies
          </strong>
          . I enjoy exploring how things work under the hood, experimenting with
          new tools, and continuously challenging myself to build better
          software.
        </p>
      </div>

      <h2 className="page-subtitle">What I Do</h2>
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
    </div>
  );
}
