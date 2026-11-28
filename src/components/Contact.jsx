import { useState } from "react";
import { EnvelopeFill, Whatsapp, Linkedin, Github, GeoAltFill } from "react-bootstrap-icons";
import { profile } from "../data";

export const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  // Update one field of the form
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // No server: open the visitor's email app with the message filled in
  const send = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  // Contact tiles from the original design
  const items = [
    { icon: <EnvelopeFill />, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    // Opens a WhatsApp chat with Alaric
    { icon: <Whatsapp />, label: "WhatsApp", value: profile.whatsappDisplay, href: `https://wa.me/${profile.whatsapp}` },
    { icon: <Linkedin />, label: "LinkedIn", value: "alaric-shiran", href: profile.linkedin },
    { icon: <Github />, label: "GitHub", value: "alaricXshiran", href: profile.github },
    { icon: <GeoAltFill />, label: "Location", value: profile.location },
  ];

  return (
    <section className="section" id="connect">
      {/* Gradient box from the original design */}
      <div className="contact-box" data-reveal="">
        <span className="section-label mono">05 — Contact</span>
        <h2 className="contact-title">
          Let&apos;s build
          <br />
          something
        </h2>
        <p className="section-lead">
          I&apos;m open to software engineering roles. The quickest way to reach me is by email or WhatsApp.
        </p>

        <div className="contact-grid">
          <form className="contact-form" onSubmit={send}>
            <label className="mono">
              Name
              <input name="name" value={form.name} onChange={update} required />
            </label>
            <label className="mono">
              Email
              <input type="email" name="email" value={form.email} onChange={update} required />
            </label>
            <label className="mono">
              Message
              <textarea name="message" rows="4" value={form.message} onChange={update} required />
            </label>
            <button type="submit" className="solid-btn">
              Send me a message
            </button>
          </form>

          <div className="contact-items">
            {items.map(({ icon, label, value, href }) => {
              const body = (
                <>
                  <span className="contact-icon">{icon}</span>
                  <span className="contact-text">
                    <small className="mono">{label}</small>
                    <strong>{value}</strong>
                  </span>
                </>
              );
              // Items with a link are clickable; Location is plain text
              return href ? (
                <a
                  className="contact-item"
                  key={label}
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noreferrer"
                >
                  {body}
                </a>
              ) : (
                <div className="contact-item" key={label}>
                  {body}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
