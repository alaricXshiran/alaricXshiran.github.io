// Section header: small numbered label (e.g. "01 — About") over a bold title and lead line
export const SectionLabel = ({ number, label, title, lead }) => (
  <header className="section-head" data-reveal="">
    <span className="section-label mono">
      {number} — {label}
    </span>
    {title && <h2>{title}</h2>}
    {lead && <p className="section-lead">{lead}</p>}
  </header>
);
