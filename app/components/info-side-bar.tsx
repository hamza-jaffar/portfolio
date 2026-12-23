import Image from "next/image";
import { CalendarDays, Mail, MapPin, Phone } from "lucide-react";

const details = [
  { icon: Phone, label: "Phone", value: "+91 786XX XX740" },
  { icon: Mail, label: "Email", value: "hello@example.com" },
  { icon: MapPin, label: "Location", value: "Surat, Gujarat" },
  { icon: CalendarDays, label: "Birthday", value: "12 Nov, 2003" },
];

export default function InfoSideBar() {
  return (
    <aside className="profile-card" aria-label="Profile information">
      <Image
        className="profile-avatar"
        src="/avatar.svg"
        alt="Illustrated portrait"
        width={112}
        height={112}
        priority
      />
      <h2>Vishal K. Bhingradiya</h2>
      <p className="profile-role">MERN + Flutter Dev.</p>

      <div className="social-links" aria-label="Social profiles">
        <a href="#contact" aria-label="Instagram">
          <span className="social-instagram">◎</span>
        </a>
        <a href="#contact" aria-label="LinkedIn">
          <span className="social-linkedin">in</span>
        </a>
        <a href="#contact" aria-label="GitHub">
          <span className="social-github">GH</span>
        </a>
        <a href="#contact" aria-label="Behance">
          <span className="social-behance">Bē</span>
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

      <a className="resume-button" href="#contact">
        View Resume
      </a>
    </aside>
  );
}
