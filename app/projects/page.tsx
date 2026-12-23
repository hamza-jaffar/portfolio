const projects = [
  {
    title: "Resto Mania",
    category: "Flutter",
    preview: "preview-resto",
    label: "Resto",
  },
  {
    title: "Furniture Website",
    category: "React + PHP",
    preview: "preview-furniture",
    label: "Maison",
  },
  {
    title: "Case Study E-Learning Website",
    category: "Figma",
    preview: "preview-learning",
    label: "Learn",
  },
  {
    title: "Responsive Design Demo",
    category: "Figma",
    preview: "preview-responsive",
    label: "Design",
  },
  {
    title: "Industri Metrics",
    category: "Android App",
    preview: "preview-metrics",
    label: "Metrics",
  },
  {
    title: "Wallpaper App",
    category: "Android App",
    preview: "preview-wallpaper",
    label: "Wallify",
  },
];

export default function Projects() {
  return (
    <div className="portfolio-page projects-page">
      <h1 className="page-title">Projects</h1>
      <div className="portfolio-project-grid">
        {projects.map((project) => (
          <article className="portfolio-project-card" key={project.title}>
            <div className={`project-preview ${project.preview}`} aria-hidden="true">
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
              <h2>{project.title}</h2>
              <p>{project.category}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
