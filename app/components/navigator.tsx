"use client";

import { BriefcaseBusiness, Contact, House, PanelsTopLeft, Wrench } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "About", icon: House },
  { href: "/experience", label: "Experience", icon: BriefcaseBusiness },
  { href: "/projects", label: "Projects", icon: PanelsTopLeft },
  { href: "/skills", label: "Skills", icon: Wrench },
  { href: "/contact", label: "Contact", icon: Contact },
];

export default function Navigator() {
  const pathname = usePathname();

  return (
    <nav className="section-nav" aria-label="Portfolio sections">
      {links.map(({ href, label, icon: Icon }) => {
        const isCurrent = pathname === href;

        return (
          <Link
            aria-current={isCurrent ? "page" : undefined}
            className={isCurrent ? "nav-link is-current" : "nav-link"}
            href={href}
            key={href}
          >
            <Icon size={17} strokeWidth={2} aria-hidden="true" />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
