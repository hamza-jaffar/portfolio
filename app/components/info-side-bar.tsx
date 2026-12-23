import Image from "next/image";
import { CalendarDays, Mail, MapPin, Phone } from "lucide-react";

const details = [
  { icon: Phone, label: "Phone", value: "+92 3466624947" },
  { icon: Mail, label: "Email", value: "hamzajaffer231006@gmail.com" },
  { icon: MapPin, label: "Location", value: "Sialkot, Punjab" },
  { icon: CalendarDays, label: "Birthday", value: "23 Oct, 2006" },
];

export default function InfoSideBar() {
  return (
    <aside className="profile-card" aria-label="Profile information">
      <Image
        className="profile-avatar"
        src="/assets/me.jpg"
        alt="Illustrated portrait"
        width={112}
        height={112}
        priority
      />
      <h2>Hamza Jaffar</h2>
      <p className="profile-role">Full Stack Web Developer</p>

      <div className="social-links" aria-label="Social profiles">
        <a
          href="https://www.linkedin.com/in/hamza-jaffar-0a249834a/"
          target="__blank"
          aria-label="LinkedIn"
        >
          <span className="social-linkedin">in</span>
        </a>
        <a href="https://github.com/hamza-jaffar" aria-label="GitHub">
          <span className="social-github">GH</span>
        </a>
      </div>

      <dl className="profile-details">
        {details.map(({ icon: Icon, label, value }) => (
          <div className="profile-detail" key={label}>
            <dt>
              <span className="detail-icon">
                <Icon size={15} strokeWidth={2.2} aria-hidden="true" />
              </span>
              <span className="sr-only">{label}</span>
            </dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <a
        className="resume-button"
        href="/assets/resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="View and download Hamza Jaffar's resume"
      >
        View Resume
      </a>
    </aside>
  );
}
