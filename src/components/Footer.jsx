import { Linkedin, Github, EnvelopeFill, Whatsapp } from "react-bootstrap-icons";
import { profile } from "../data";

// Footer: name and year on the left, round icon links on the right
export const Footer = () => (
  <footer className="footer">
    <span className="mono muted">
      © {new Date().getFullYear()} {profile.name}
    </span>
    <div className="icon-row">
      <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
        <Linkedin />
      </a>
      <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
        <Github />
      </a>
      <a href={`mailto:${profile.email}`} aria-label="Email">
        <EnvelopeFill />
      </a>
      {/* WhatsApp chat link */}
      <a href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp">
        <Whatsapp />
      </a>
    </div>
  </footer>
);
