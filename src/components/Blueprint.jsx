import { useEffect, useRef, useState } from "react";
import { ArrowClockwise, ArrowsAngleExpand } from "react-bootstrap-icons";

const STEP_MS = 1000; // how long each step stays lit while the flow plays
const DONE = 99; // past the last step: everything is lit

const reducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

const Node = ({ as: Tag = "div", tone, name, lines, className = "" }) => (
  <Tag className={`bp-node bp-${tone} ${className}`}>
    <strong>{name}</strong>
    {lines.map((line) => (
      <span key={line}>{line}</span>
    ))}
  </Tag>
);

// Line between a box and the shared box below it. Two arrowheads mean data goes both ways.
const Link = ({ oneWay }) => (
  <svg width="12" height="30" viewBox="0 0 12 30" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M6 3V27M2 23L6 27L10 23" />
    {!oneWay && <path d="M2 7L6 3L10 7" />}
  </svg>
);

// "How it works" for one project, drawn as real text and boxes so it follows the
// site's theme and stays readable on a phone. The steps play once when first seen.
export const Blueprint = ({ chart, image }) => {
  const [step, setStep] = useState(DONE);
  const flowRef = useRef(null);
  const count = Math.max(0, ...chart.sections.map((s) => s.steps?.length ?? 0));

  // Play when the steps scroll into view
  useEffect(() => {
    if (!flowRef.current || reducedMotion() || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setStep(0);
        observer.disconnect();
      },
      { threshold: 0.4 }
    );
    observer.observe(flowRef.current);
    return () => observer.disconnect();
  }, []);

  // Move on one step at a time, then stop with everything lit
  useEffect(() => {
    if (step >= DONE) return;
    const id = setTimeout(() => setStep(step + 1 < count ? step + 1 : DONE), STEP_MS);
    return () => clearTimeout(id);
  }, [step, count]);

  const stepState = (i) => (step >= DONE || i < step ? "" : i === step ? "is-now" : "is-waiting");

  return (
    <div className="bp-body">
      <div className="bp-head">
        <div>
          <h4>How it works</h4>
          <p>{chart.summary}</p>
        </div>
        <div className="bp-tools">
          <button type="button" className="bp-tool bp-replay" onClick={() => setStep(0)} aria-label="Play the steps again">
            <ArrowClockwise aria-hidden="true" /> <span>Play</span>
          </button>
          <a className="bp-tool" href={image} target="_blank" rel="noreferrer" aria-label="Open the diagram as a picture">
            <ArrowsAngleExpand aria-hidden="true" />
          </a>
        </div>
      </div>

      {chart.sections.map(({ title, row, steps, hub, oneWay, note }) => (
        <section className="bp-section" key={title} style={{ "--n": (row ?? steps).length }}>
          <h5>{title}</h5>
          {row && (
            <div className="bp-row">
              {row.map((node) => (
                <Node key={node.name} {...node} />
              ))}
            </div>
          )}
          {steps && (
            <ol className="bp-flow" ref={steps.length === count ? flowRef : null}>
              {steps.map((node, i) => (
                <Node as="li" key={node.name} {...node} className={steps.length === count ? stepState(i) : ""} />
              ))}
            </ol>
          )}
          {hub && (
            <>
              <div className="bp-links">
                {row.map((node) => (
                  <Link key={node.name} oneWay={oneWay} />
                ))}
              </div>
              <Node {...hub} className="bp-hub" />
            </>
          )}
          {note && <p className="bp-note">{note}</p>}
        </section>
      ))}
    </div>
  );
};
