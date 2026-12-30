import { useEffect, useRef, useState } from "react";
import { Github, BoxArrowUpRight, ArrowLeft, ArrowRight } from "react-bootstrap-icons";
import colorSharp from "../assets/img/color-sharp.webp";
import { projects, projectGroups, profile } from "../data";
import { charts } from "../charts";
import { SectionLabel } from "./SectionLabel";
import { Blueprint } from "./Blueprint";

// Same order as the list on the page, so Next always moves to the next name
const ordered = projectGroups.flatMap((group) => projects.filter((p) => p.group === group));

// "ClinicSupport – Clinic Queue Booking Platform" -> name and what it is
const splitTitle = (title) => title.split(" – ");
// "/charts/store-app.svg" -> "store-app"
const chartKey = (path) => path.split("/").pop().replace(".svg", "");

export const Projects = () => {
  const [active, setActive] = useState(0);
  const stageRef = useRef(null);
  const listRef = useRef(null);
  const count = ordered.length;
  const project = ordered[active];
  const [name, subtitle] = splitTitle(project.title);
  const chart = charts[chartKey(project.chart)];
  const { screen } = project;

  const show = (i) => {
    setActive((i + count) % count);
    // If the reader is far down a long diagram, go back to the top of the new one
    const stage = stageRef.current;
    if (stage.getBoundingClientRect().top < 0) stage.scrollIntoView({ block: "start" });
  };

  // On phones the list is one swipeable row: keep the chosen name in view
  useEffect(() => {
    const list = listRef.current;
    const pick = list.querySelector("[aria-current]");
    if (list.scrollWidth <= list.clientWidth) return;
    const offset = pick.getBoundingClientRect().left - list.getBoundingClientRect().left;
    list.scrollTo({ left: list.scrollLeft + offset - (list.clientWidth - pick.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  return (
    <section className="section" id="projects">
      <SectionLabel
        number="03"
        label="Work"
        title="Projects"
        lead="Pick a project to see its main screen, what it does and how it works inside."
      />

      <nav className="work-index" ref={listRef} aria-label="Projects">
        {projectGroups.map((group) => (
          <div className="work-group" key={group}>
            <h3>{group}</h3>
            <ul>
              {ordered.map(
                (p, i) =>
                  p.group === group && (
                    <li key={p.title}>
                      <button
                        type="button"
                        className="work-pick"
                        aria-current={i === active ? "true" : undefined}
                        onClick={() => show(i)}
                      >
                        {splitTitle(p.title)[0]}
                      </button>
                    </li>
                  )
              )}
            </ul>
          </div>
        ))}
      </nav>

      <div className={`work-stage ${screen ? "has-screen" : ""}`} ref={stageRef}>
        {/* The key restarts the entry animation for each project */}
        <article className="work-info" key={project.title}>
          <h3>{name}</h3>
          {subtitle && <p className="work-sub">{subtitle}</p>}
          <p className="work-kind">{project.category}</p>
          <p className="work-text">{project.description}</p>
          <div className="chips">
            {project.tech.map((t) => (
              <span className="chip" key={t}>
                {t}
              </span>
            ))}
          </div>
          {(project.code || project.demo) && (
            <div className="project-links">
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noreferrer">
                  <BoxArrowUpRight /> Live demo
                </a>
              )}
              {project.code && (
                <a href={project.code} target="_blank" rel="noreferrer">
                  <Github /> Code
                </a>
              )}
            </div>
          )}
        </article>

        {screen && (
          <a
            className={`work-screen is-${screen.kind}`}
            style={{ "--back": screen.back }}
            href={screen.src}
            target="_blank"
            rel="noreferrer"
            key={screen.src}
          >
            <img src={screen.src} alt={`Main screen of ${name}`} decoding="async" />
          </a>
        )}

        {chart && (
          <div className="bp">
            <Blueprint key={project.title} chart={chart} image={project.chart} />
          </div>
        )}

        <div className="work-steps">
          <button type="button" className="work-step" onClick={() => show(active - 1)} aria-label="Previous project">
            <ArrowLeft />
          </button>
          <button type="button" className="work-step" onClick={() => show(active + 1)} aria-label="Next project">
            <ArrowRight />
          </button>
          <span className="work-count" aria-live="polite">
            <span className="visually-hidden">{name}, </span>
            {active + 1} of {count}
          </span>
        </div>
      </div>

      <div className="more">
        <a className="outline-btn" href={profile.github} target="_blank" rel="noreferrer">
          <Github /> More on GitHub
        </a>
      </div>

      <img className="glow glow-left" src={colorSharp} alt="" loading="lazy" />
    </section>
  );
};
