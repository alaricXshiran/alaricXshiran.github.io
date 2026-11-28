import colorSharp2 from "../assets/img/color-sharp2.webp";
import { profile, projects, experience, skills, languages, interests, strengths } from "../data";
import { SectionLabel } from "./SectionLabel";
import { stagger } from "../reveal";

// Count every distinct skill across all groups
const techCount = new Set(skills.flatMap((g) => g.items)).size;

// Pad single digits so numbers read "09+" like a counter
const pad = (n) => String(n).padStart(2, "0");

// Every number here is worked out from data.js, so it stays accurate
const stats = [
  { value: `${pad(projects.length)}+`, label: "Projects" },
  { value: pad(experience.length), label: "Companies" },
  { value: `${pad(techCount)}+`, label: "Technologies" },
  { value: pad(languages.length), label: "Languages spoken" },
];

export const About = () => {
  return (
    <section className="section" id="about">
      <SectionLabel number="01" label="About" />

      <div className="about-grid" data-reveal="">
        <span className="mono muted">{profile.location}</span>
        <p className="about-text">{profile.about}</p>
      </div>

      <div className="stats">
        {stats.map(({ value, label }, i) => (
          <div className="card stat" key={label} {...stagger(i, 90, 4)}>
            <strong className="gradient-text">{value}</strong>
            <span className="mono muted">{label}</span>
          </div>
        ))}
      </div>

      {/* The original info cards */}
      <div className="card-grid three">
        <div className="card info-card" {...stagger(0)}>
          <h3>Languages</h3>
          {languages.map(({ name, level }) => (
            <div className="info-row" key={name}>
              <strong>{name}</strong>
              <span>{level}</span>
            </div>
          ))}
        </div>
        <div className="card info-card" {...stagger(1)}>
          <h3>Strengths</h3>
          <ul>
            {strengths.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="card info-card" {...stagger(2)}>
          <h3>Hobbies &amp; Interests</h3>
          <ul>
            {interests.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <img className="glow glow-right" src={colorSharp2} alt="" loading="lazy" />
    </section>
  );
};
