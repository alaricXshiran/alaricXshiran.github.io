import { experience, education } from "../data";
import { SectionLabel } from "./SectionLabel";
import { stagger } from "../reveal";

export const Experience = () => {
  return (
    <section className="section" id="experience">
      <SectionLabel
        number="02"
        label="Experience"
        title="Experience"
        lead="Where I've worked and what I did there."
      />

      {/* Red-to-blue line with a card per job, as in the original design */}
      <div className="timeline">
        {experience.map((job, i) => (
          <article className="card timeline-item" key={job.role + job.company} {...stagger(i, 120, 99)}>
            <div className="timeline-head">
              <div>
                <h3>{job.role}</h3>
                <span className="timeline-company">{job.company}</span>
              </div>
              {job.period && <span className="badge">{job.period}</span>}
            </div>
            <ul>
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className="chips">
              {job.tech.map((t) => (
                <span className="chip" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <h3 className="sub-label mono" data-reveal="">
        Education
      </h3>
      <div className="card-grid three">
        {education.map(({ title, detail }, i) => (
          <div className="card edu" key={title} {...stagger(i)}>
            <strong>{title}</strong>
            {detail && <span className="mono muted">{detail}</span>}
          </div>
        ))}
      </div>
    </section>
  );
};
