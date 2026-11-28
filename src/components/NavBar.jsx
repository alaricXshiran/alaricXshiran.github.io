import { useEffect, useState } from "react";
import { Linkedin, Github, EnvelopeFill, Download, SunFill, MoonStarsFill } from "react-bootstrap-icons";
import logo from "../assets/img/logo.svg";
import { profile } from "../data";
import { getInitialTheme, applyTheme } from "../theme";

// CV lives in public/, so this URL never changes (the QR code on the CV points here)
const resumeFile = "/Alaric_Shiran_CV.pdf";

// Menu links, in page order. Each id matches a section's id.
const links = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "stack", label: "Stack" },
  { id: "connect", label: "Contact" },
];

export const NavBar = () => {
  const [theme, setTheme] = useState(getInitialTheme);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Save and apply the theme whenever it changes
  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  // Give the bar a background once the page has scrolled a little
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu after a link is tapped
  const close = () => setOpen(false);

  return (
    <header className={`nav${scrolled || open ? " nav-solid" : ""}${open ? " nav-open" : ""}`}>
      <div className="nav-inner">
        <a className="nav-brand" href="#top" onClick={close}>
          <img src={logo} alt="" width="34" height="34" />
          <span>{profile.name}</span>
        </a>

        <button
          type="button"
          className="nav-burger mono"
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <div id="nav-menu" className="nav-menu">
          <nav className="nav-links mono">
            {links.map(({ id, label }) => (
              <a key={id} href={`#${id}`} onClick={close}>
                {label}
              </a>
            ))}
          </nav>

          {/* Round icon buttons from the original design */}
          <div className="icon-row">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn">
              <Linkedin />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub">
              <Github />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email" title="Email">
              <EnvelopeFill />
            </a>
            <a href={resumeFile} download="Alaric_Shiran_CV.pdf" aria-label="Download CV" title="Download CV">
              <Download />
            </a>
            <button
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Light mode" : "Dark mode"}
            >
              {theme === "dark" ? <SunFill /> : <MoonStarsFill />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
