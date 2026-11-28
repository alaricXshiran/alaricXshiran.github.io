import { useEffect, useState } from "react";
import { ArrowRightCircle, Download } from "react-bootstrap-icons";
import { profile } from "../data";

// CV lives in public/, so this URL never changes (the QR code on the CV points here)
const resumeFile = "/Alaric_Shiran_CV.pdf";

// Current time in the given time zone, e.g. "11:34"
const timeIn = (timeZone) =>
  new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone }).format(new Date());

export const Banner = () => {
  const [time, setTime] = useState(() => timeIn(profile.timeZone));

  // Refresh the clock every 15 seconds
  useEffect(() => {
    const id = setInterval(() => setTime(timeIn(profile.timeZone)), 15000);
    return () => clearInterval(id);
  }, []);

  // Split the name so each word sits on its own line
  const [first, ...rest] = profile.name.split(" ");

  return (
    <section className="hero" id="top">
      {/* Gradient badge from the original design */}
      <span className="tagline">{profile.roles.join(" · ")}</span>

      <h1 className="hero-name">
        <span className="hero-line">{first}</span>
        <span className="hero-line">{rest.join(" ")}</span>
      </h1>

      <div className="hero-buttons">
        <a className="link-btn" href="#connect">
          Let&apos;s Connect <ArrowRightCircle size={24} />
        </a>
        <a className="outline-btn" href={resumeFile} download="Alaric_Shiran_CV.pdf">
          Download CV <Download size={18} />
        </a>
      </div>

      <div className="hero-strip mono">
        <span>{profile.tagline.join(" · ")}</span>
        <div className="hero-strip-right">
          {profile.available && (
            <span className="hero-available">
              <i className="dot" aria-hidden="true" /> Available for work
            </span>
          )}
          <span>
            {profile.clockCity} {time}
          </span>
          <a href="#about" className="hero-down" aria-label="Scroll to About">
            ↓
          </a>
        </div>
      </div>
    </section>
  );
};
