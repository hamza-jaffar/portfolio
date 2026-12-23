import Image from "next/image";
import { BrainCircuit, Network, type LucideIcon } from "lucide-react";

type Skill = {
  name: string;
  logo?: string;
  Icon?: LucideIcon;
  monochrome?: boolean;
};

type SkillGroup = {
  title: string;
  skills: Skill[];
};

const skillGroups = [
  {
    title: "Frontend Development",
    skills: [
      { name: "React", logo: "react" },
      { name: "Next.js", logo: "nextjs", monochrome: true },
      { name: "JavaScript", logo: "javascript" },
      { name: "TypeScript", logo: "typescript" },
      { name: "HTML5", logo: "html5" },
      { name: "CSS3", logo: "css3" },
      { name: "Tailwind CSS", logo: "tailwindcss" },
    ],
  },
  {
    title: "Backend Development",
    skills: [
      { name: "Laravel", logo: "laravel" },
      { name: "PHP", logo: "php" },
      { name: "Node.js", logo: "nodejs" },
      { name: "NestJS", logo: "nestjs" },
      { name: "Express.js", logo: "express", monochrome: true },
      { name: "REST APIs", Icon: Network },
    ],
  },
  {
    title: "Programming & Databases",
    skills: [
      { name: "Rust", logo: "rust", monochrome: true },
      { name: "JavaScript", logo: "javascript" },
      { name: "TypeScript", logo: "typescript" },
      { name: "PHP", logo: "php" },
      { name: "C++", logo: "cplusplus" },
      { name: "MySQL", logo: "mysql" },
      { name: "PostgreSQL", logo: "postgresql" },
      { name: "MongoDB", logo: "mongodb" },
      { name: "Redis", logo: "redis" },
    ],
  },
  {
    title: "Tools & Technologies",
    skills: [
      { name: "Git", logo: "git" },
      { name: "GitHub", logo: "github", monochrome: true },
      { name: "Docker", logo: "docker" },
      { name: "Shopify", logo: "shopify", monochrome: true },
      { name: "Figma", logo: "figma" },
      { name: "Postman", logo: "postman" },
      { name: "VS Code", logo: "vscode" },
      { name: "Linux", logo: "linux" },
    ],
  },
  {
    title: "Other Technologies",
    skills: [
      { name: "Tauri", logo: "tauri" },
      { name: "Flutter", logo: "flutter" },
      { name: "AI Integration", Icon: BrainCircuit },
    ],
  },
] satisfies SkillGroup[];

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
                <span className="skill-icon-frame" aria-hidden="true">
                  {skill.logo ? (
                    <Image
                      src={`/assets/skills/${skill.logo}.svg`}
                      alt=""
                      width={28}
                      height={28}
                      className={`skill-icon${skill.monochrome ? " skill-icon--monochrome" : ""}`}
                      unoptimized
                    />
                  ) : skill.Icon ? (
                    <skill.Icon className="skill-icon skill-icon--lucide" size={27} strokeWidth={1.8} />
                  ) : null}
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
