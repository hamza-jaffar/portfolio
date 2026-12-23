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
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <Image
            src="/assets/social/linkedin.svg"
            alt=""
            width={15}
            height={15}
            className="social-icon"
            unoptimized
          />
        </a>
        <a
          href="https://github.com/hamza-jaffar"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <Image
            src="/assets/skills/github.svg"
            alt=""
            width={15}
            height={15}
            className="social-icon"
            unoptimized
          />
        </a>
      </div>

      <dl className="profile-details">
        {details.map(({ icon: Icon, label, value }) => {
          const [emailName, emailDomain] = value.split("@");

          return (
            <div className="profile-detail" key={label}>
              <dt>
                <span className="detail-icon">
                  <Icon size={15} strokeWidth={2.2} aria-hidden="true" />
                </span>
                <span className="sr-only">{label}</span>
              </dt>
              <dd className={label === "Email" ? "profile-email" : undefined}>
                {label === "Email" && emailDomain ? (
                  <>
                    <span>{emailName}</span>
                    <span>@{emailDomain}</span>
                  </>
                ) : (
                  value
                )}
              </dd>
            </div>
          );
        })}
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
