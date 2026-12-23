import { Code2, ExternalLink } from "lucide-react";

type Project = {
  title: string;
  category: string;
  preview: string;
  label: string;
  description: string;
  technologies: string[];
  status: string;
  githubUrl?: string;
  liveUrl?: string;
};

const projects = [
  {
    title: "Pixora",
    category: "Desktop Application",
    preview: "preview-pixora",
    label: "Pixora",
    description:
      "A professional media optimization studio for compressing and converting images and videos. Built with local processing, batch operations, and FFmpeg integration.",
    technologies: ["Tauri 2", "React", "TypeScript", "Rust", "FFmpeg"],
    status: "In Development",
    githubUrl: "https://github.com/hamza-jaffar/pixora",
  },
  {
    title: "Degvora CMS",
    category: "Content Management System",
    preview: "preview-cms",
    label: "Degvora",
    description:
      "A modern content management system for managing website content, products, categories, galleries, and dynamic pages through an intuitive admin interface.",
    technologies: ["Laravel", "React", "Inertia.js", "MySQL", "Tailwind CSS"],
    status: "Completed",
    githubUrl: "https://github.com/hamza-jaffar/degvora-cms",
  },
  {
    title: "Flexi Field",
    category: "Shopify App",
    preview: "preview-flexi",
    label: "Flexi",
    description:
      "A Shopify application designed to extend product customization with flexible input fields, dynamic options, and enhanced product configuration experiences.",
    technologies: ["Laravel", "React", "Shopify API", "MySQL"],
    status: "Completed",
    liveUrl: "https://apps.shopify.com/flexi-fields",
  },
  {
    title: "POS Management System",
    category: "Desktop / Web Application",
    preview: "preview-pos",
    label: "POS",
    description:
      "A point-of-sale management system focused on streamlining sales operations, inventory management, product organization, and transaction handling.",
    technologies: ["Laravel", "React", "Inertia.js", "MySQL"],
    status: "Completed",
    githubUrl: "https://github.com/hamza-jaffar/inventory-management-system",
  },
  {
    title: "Redis Clone",
    category: "Systems Programming",
    preview: "preview-redis",
    label: "Redis",
    description:
      "A lightweight Redis-inspired in-memory key-value store featuring TCP networking, command parsing, concurrent access, and persistent storage using an Append-Only File.",
    technologies: ["Rust", "TCP", "Concurrency", "File I/O"],
    status: "Completed",
    githubUrl: "https://github.com/hamza-jaffar/rust-redis-clone",
  },
  {
    title: "Digital Signage Platform",
    category: "Full-Stack Web Application",
    preview: "preview-signage",
    label: "Signage",
    description:
      "A digital signage management platform for assigning content to screens, scheduling playlists, and broadcasting important alerts across connected displays.",
    technologies: ["PostgreSQL", "Express.js", "React", "Node.js"],
    status: "Completed",
    githubUrl: "https://github.com/hamza-jaffar/signage-platform",
  },
  {
    title: "SK Couture House",
    category: "E-Commerce Website",
    preview: "preview-couture",
    label: "SK Couture",
    description:
      "A designer fashion e-commerce platform built to showcase and sell premium clothing collections. Features a modern storefront, product and category management, organized collections, and a responsive shopping experience tailored for fashion customers.",
    technologies: ["Laravel", "React", "Inertia.js", "MySQL", "Tailwind CSS"],
    status: "Completed",
    liveUrl: "https://skcouturehouse.com",
  },
] satisfies Project[];

export default function Projects() {
  return (
    <div className="portfolio-page projects-page">
      <h1 className="page-title">Projects</h1>
      <div className="portfolio-project-grid">
        {projects.map((project) => {
          const githubUrl = project.githubUrl?.trim();
          const liveUrl = project.liveUrl?.trim();

          return (
            <article className="portfolio-project-card" key={project.title}>
              <div
                className={`project-preview ${project.preview}`}
                aria-hidden="true"
              >
                <div className="preview-window">
                  <div className="preview-toolbar">
                    <i />
                    <i />
                    <i />
                  </div>
                  <div className="preview-screen">
                    <div className="preview-brand">{project.label}</div>
                    <div className="preview-hero">
                      <span />
                      <div className="preview-lines">
                        <i />
                        <i />
                      </div>
                    </div>
                    <div className="preview-row">
                      <i />
                      <i />
                      <i />
                    </div>
                  </div>
                </div>
              </div>
              <div className="portfolio-project-copy">
                <div className="project-card-heading">
                  <div>
                    <h2>{project.title}</h2>
                    <p className="project-category">{project.category}</p>
                  </div>
                  <span
                    className={`project-status status-${project.status
                      .toLowerCase()
                      .replace(" ", "-")}`}
                  >
                    {project.status}
                  </span>
                </div>
                <p className="portfolio-project-description">
                  {project.description}
                </p>
                <div className="project-card-footer">
                  <div className="project-tech-list">
                    {project.technologies.slice(0, 3).map((technology) => (
                      <span className="project-tech" key={technology}>
                        {technology}
                      </span>
                    ))}
                  </div>
                  {(liveUrl || githubUrl) && (
                    <div className="project-links">
                      {liveUrl && (
                        <a
                          className="project-live-link"
                          href={liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${project.title}`}
                        >
                          <ExternalLink size={13} aria-hidden="true" />
                          <span>Live Site</span>
                        </a>
                      )}
                      {githubUrl && (
                        <a
                          className="project-github-link"
                          href={githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} on GitHub`}
                        >
                          <Code2 size={14} aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
