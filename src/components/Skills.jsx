import { skills } from "../data";
import { SectionLabel } from "./SectionLabel";

// Total number of skills, shown under the list
const total = skills.reduce((sum, g) => sum + g.items.length, 0);

export const Skills = () => {
  return (
    <section className="section" id="stack">
      <SectionLabel
        number="04"
        label="Stack"
        title="Skills"
        lead="The languages, frameworks and tools I work with."
      />

      {/* One card holding a row per skill group */}
      <div className="card stack-card" data-reveal="">
        {skills.map(({ group, items }) => (
          <div className="stack-row" key={group}>
            <div className="stack-head">
              <h3>{group}</h3>
              {/* Item count, padded to two digits */}
              <span className="mono muted">{String(items.length).padStart(2, "0")}</span>
            </div>
            <div className="chips">
              {items.map((item) => (
                <span className="chip" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <p className="mono muted stack-total">
        {total} tools across {skills.length} areas
      </p>
    </section>
  );
};
