import { BriefcaseBusiness, Contact, House, PanelsTopLeft, Wrench } from "lucide-react";

const links = [
  { href: "#about", label: "About", icon: House },
  { href: "#experience", label: "Experience", icon: BriefcaseBusiness },
  { href: "#projects", label: "Projects", icon: PanelsTopLeft },
  { href: "#skills", label: "Skills", icon: Wrench },
  { href: "#contact", label: "Contact", icon: Contact },
];

export default function Navigator() {
  return (
    <nav className="section-nav" aria-label="Portfolio sections">
      {links.map(({ href, label, icon: Icon }, index) => (
        <a
          className={index === 0 ? "nav-link is-current" : "nav-link"}
          href={href}
          key={href}
        >
          <Icon size={17} strokeWidth={2} aria-hidden="true" />
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}
