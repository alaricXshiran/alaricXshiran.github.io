import { useCallback, useEffect, useRef, useState } from "react";
import { Github, BoxArrowUpRight, Diagram3, ChevronUp, ChevronDown } from "react-bootstrap-icons";
import colorSharp from "../assets/img/color-sharp.webp";
import { projects, profile } from "../data";
import { SectionLabel } from "./SectionLabel";

const AUTO_SPIN_MS = 6000; // time between automatic turns of the wheel
const CARD_STEP = 112; // vertical distance between cards, in px
const EASE = 0.14; // how quickly the wheel catches up with its target each frame (0–1)
const SNAP_DELAY = 140; // ms after the last scroll before the wheel settles on a card

const pad = (n) => String(n).padStart(2, "0");
// Modulo that also works for negative numbers
const mod = (n, m) => ((n % m) + m) % m;

export const Projects = () => {
  const count = projects.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // pos = where the wheel is drawn now, target = where it is heading. Both are
  // fractional card indexes, so the wheel can sit between cards while you scroll.
  const pos = useRef(0);
  const target = useRef(0);
  const cardRefs = useRef([]);
  const wheelRef = useRef(null);
  const snapTimer = useRef(null);

  // Place every card for the current position (runs every animation frame)
  const draw = useCallback(() => {
    cardRefs.current.forEach((el, i) => {
      if (!el) return;
      // Shortest distance to the centre, so the list loops like a real wheel
      let off = mod(i - pos.current + count / 2, count) - count / 2;
      const abs = Math.abs(off);
      el.style.transform = `translateY(${off * CARD_STEP}px) rotateX(${off * -22}deg) scale(${1 - Math.min(abs, 3) * 0.08})`;
      el.style.opacity = String(Math.max(0, 1 - abs * 0.36));
      el.style.zIndex = String(10 - Math.round(abs));
      el.style.pointerEvents = abs > 2.5 ? "none" : "auto";
    });
  }, [count]);

  // Animation loop: ease pos towards target, then update the highlighted project
  useEffect(() => {
    let frame;
    const tick = () => {
      const diff = target.current - pos.current;
      pos.current = Math.abs(diff) < 0.001 ? target.current : pos.current + diff * EASE;
      draw();
      const nearest = mod(Math.round(pos.current), count);
      setActive((a) => (a === nearest ? a : nearest)); // only re-renders when it changes
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [draw, count]);

  // Move the target by whole cards (arrows, keys, auto-spin)
  const spin = useCallback((step) => {
    target.current = Math.round(target.current) + step;
  }, []);

  // Jump to a specific card by the shortest way round
  const goTo = (i) => {
    const current = Math.round(target.current);
    const delta = mod(i - current + count / 2, count) - count / 2;
    target.current = current + delta;
  };

  // After scrolling stops, settle exactly on the nearest card
  const scheduleSnap = () => {
    clearTimeout(snapTimer.current);
    snapTimer.current = setTimeout(() => {
      target.current = Math.round(target.current);
    }, SNAP_DELAY);
  };

  // Mouse wheel / trackpad: move the wheel continuously with the scroll
  useEffect(() => {
    const el = wheelRef.current;
    const onWheel = (e) => {
      e.preventDefault(); // keep the page still while spinning the list
      const px = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaY; // lines -> pixels
      // Cap each event so one fast flick can't race through the whole list
      target.current += Math.max(-0.6, Math.min(0.6, px / 240));
      scheduleSnap();
    };
    // passive: false is needed so preventDefault can stop the page scrolling
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      clearTimeout(snapTimer.current);
    };
  }, []);

  // Touch: drag the wheel with your finger, then it settles on a card
  const touch = useRef(null);
  const onTouchStart = (e) => {
    touch.current = { y: e.touches[0].clientY, start: target.current };
    setPaused(true);
  };
  const onTouchMove = (e) => {
    if (!touch.current) return;
    const dy = touch.current.y - e.touches[0].clientY;
    target.current = touch.current.start + dy / CARD_STEP;
  };
  const onTouchEnd = () => {
    touch.current = null;
    target.current = Math.round(target.current);
    setPaused(false);
  };

  // Arrow keys work when the list has focus
  const onKeyDown = (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      spin(e.key === "ArrowDown" ? 1 : -1);
    }
  };

  // Turn the wheel automatically unless the visitor is hovering or using it
  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (paused || reduce) return;
    const id = setInterval(() => spin(1), AUTO_SPIN_MS);
    return () => clearInterval(id);
  }, [paused, spin, active]);

  const project = projects[active];

  return (
    <section className="section" id="projects">
      <SectionLabel
        number="03"
        label="Work"
        title="Projects"
        lead="Spin through the list to see each project in full."
      />

      <div
        className="work"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        {/* Left: the spinning card list */}
        <div className="wheel-wrap">
          <button type="button" className="wheel-arrow" onClick={() => spin(-1)} aria-label="Previous project">
            <ChevronUp />
          </button>

          <div
            className="wheel"
            ref={wheelRef}
            tabIndex={0}
            role="listbox"
            aria-label="Projects"
            aria-activedescendant={`project-${active}`}
            onKeyDown={onKeyDown}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            {projects.map((p, i) => (
              <button
                type="button"
                key={p.title}
                id={`project-${i}`}
                ref={(el) => (cardRefs.current[i] = el)}
                role="option"
                aria-selected={i === active}
                tabIndex={-1}
                className={i === active ? "card wheel-card active" : "card wheel-card"}
                onClick={() => goTo(i)}
              >
                <span className="wheel-top mono">
                  <span className="project-category">{p.category}</span>
                  <span className="muted">{pad(i + 1)}</span>
                </span>
                <span className="wheel-title">{p.title}</span>
              </button>
            ))}
          </div>

          <button type="button" className="wheel-arrow" onClick={() => spin(1)} aria-label="Next project">
            <ChevronDown />
          </button>
        </div>

        {/* Right: full details of the active project; fixed height so the page never jumps */}
        <article className="card work-detail" aria-live="polite">
          <div className="work-detail-inner" key={project.title}>
            <div className="project-top mono">
              <span className="project-category">{project.category}</span>
              <span className="muted">
                {pad(active + 1)} / {pad(count)}
              </span>
            </div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="chips">
              {project.tech.map((t) => (
                <span className="chip" key={t}>
                  {t}
                </span>
              ))}
            </div>
            {(project.chart || project.code || project.demo) && (
              <div className="project-links">
                {project.chart && (
                  <a href={project.chart} target="_blank" rel="noreferrer">
                    <Diagram3 /> How it works
                  </a>
                )}
                {project.code && (
                  <a href={project.code} target="_blank" rel="noreferrer">
                    <Github /> Code
                  </a>
                )}
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noreferrer">
                    <BoxArrowUpRight /> Live demo
                  </a>
                )}
              </div>
            )}
          </div>
          {/* Progress bar for the auto-spin timer */}
          {!paused && (
            <span className="work-timer" key={`timer-${active}`} style={{ animationDuration: `${AUTO_SPIN_MS}ms` }} />
          )}
        </article>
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
