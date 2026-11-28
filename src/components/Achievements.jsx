import { useState } from "react";
import { certificates } from "../data";
import { stagger } from "../reveal";

const FIRST_BATCH = 6; // how many certificates show before "Show more"

export const Achievements = () => {
  const [showAll, setShowAll] = useState(false);

  // Nothing to show yet, so leave the section out entirely
  if (certificates.length === 0) return null;

  const visible = showAll ? certificates : certificates.slice(0, FIRST_BATCH);

  return (
    <section className="section section-tight" id="achievements">
      <h3 className="sub-label mono" data-reveal="">
        Achievements
      </h3>

      <div className="card-grid two">
        {visible.map((cert, i) => {
          // Open the full certificate (link if given, otherwise the image itself)
          const href = cert.link || cert.image;
          return (
            <a className="card cert" key={cert.title} href={href} target="_blank" rel="noreferrer" {...stagger(i, 90, 2)}>
              <div className="cert-img">
                <img src={cert.image} alt={`${cert.title} certificate`} loading="lazy" />
              </div>
              <div className="cert-caption">
                <span>
                  <strong>{cert.title}</strong>
                  <span className="mono muted">
                    {cert.issuer}
                    {cert.date && ` · ${cert.date}`}
                  </span>
                </span>
                <span aria-hidden="true">↗</span>
              </div>
            </a>
          );
        })}
      </div>

      {certificates.length > FIRST_BATCH && (
        <div className="more">
          <button type="button" className="outline-btn" onClick={() => setShowAll(!showAll)}>
            {showAll ? "Show less" : "Show more"}
          </button>
          <span className="mono muted">
            {visible.length} of {certificates.length}
          </span>
        </div>
      )}
    </section>
  );
};
