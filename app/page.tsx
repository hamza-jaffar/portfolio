import { Code2, Database, Palette, Smartphone } from "lucide-react";

const services = [
  {
    title: "Web Front-End Development",
    description:
      "I build responsive, accessible interfaces with React and modern web tools.",
    icon: Code2,
    tone: "blue",
  },
  {
    title: "UI/UX Designing",
    description:
      "I design clear user journeys and thoughtful interfaces for every screen.",
    icon: Palette,
    tone: "pink",
  },
  {
    title: "Back-End Development",
    description:
      "I create reliable APIs and data-driven applications with Node.js.",
    icon: Database,
    tone: "violet",
  },
  {
    title: "Flutter App Development",
    description:
      "I build cross-platform mobile experiences with Flutter and Firebase.",
    icon: Smartphone,
    tone: "purple",
  },
];

export default function Home() {
  return (
    <div className="portfolio-page home-page">
      <h1 className="page-title">About</h1>
      <div className="home-copy">
        <p>
          I&apos;m a <strong>passionate tech enthusiast</strong> with a deep
          interest in <strong>web and app development</strong>. I enjoy turning
          ideas into useful, responsive experiences with clean and thoughtful
          interfaces.
        </p>
        <p>
          My toolkit spans <strong>Flutter, React, Node.js, Express</strong>,
          and modern databases. I bring together front-end development and
          back-end problem solving to build products that work beautifully.
        </p>
        <p>
          I&apos;m always learning, collaborating, and looking for ways to make
          technology more helpful and accessible.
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
