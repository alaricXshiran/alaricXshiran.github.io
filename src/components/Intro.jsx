import { useEffect, useState } from "react";
import { profile } from "../data";

// How long the name animation needs before the intro may lift (ms)
const MIN_SHOW = 1500;
// Never hold visitors longer than this, even on a very slow connection (ms).
// Kept short (was 4000) so recruiters see the site quickly.
const MAX_WAIT = 2500;
// Matches the lift-away transition in App.css (ms)
const EXIT_TIME = 750;

// Play only on the first visit in this browser tab, and never for
// visitors who asked their device for reduced motion
function shouldPlay() {
  try {
    if (sessionStorage.getItem("introSeen")) return false;
  } catch {
    // sessionStorage can be blocked; just play the intro
  }
  return !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
}

// Resolves when fonts and the page (images etc.) have finished loading
function pageLoaded() {
  const load =
    document.readyState === "complete"
      ? Promise.resolve()
      : new Promise((r) => window.addEventListener("load", r, { once: true }));
  const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
  return Promise.all([load, fonts]);
}

// Full-screen intro: the name's letters slide up one by one while a thin
// line shows loading progress, then the screen lifts away to show the site.
// Click, tap or any key skips it.
export const Intro = () => {
  const [play] = useState(shouldPlay);
  const [phase, setPhase] = useState(play ? "in" : "done"); // in -> out -> done
  const [loaded, setLoaded] = useState(false);
  const [started, setStarted] = useState(false); // kicks off the loading line

  useEffect(() => {
    if (!play) return;
    let cancelled = false;
    const timers = [];
    const root = document.documentElement;
    root.classList.add("intro-lock"); // stop the page scrolling behind the intro
    // Next frame: start the loading line creeping forward
    const raf = requestAnimationFrame(() => setStarted(true));

    // Start lifting the intro away, then remove it once the animation ends
    const leave = () => {
      if (cancelled) return;
      cancelled = true;
      setPhase("out");
      root.classList.remove("intro-lock");
      try {
        sessionStorage.setItem("introSeen", "1");
      } catch {
        // ignore: the intro will simply play again next time
      }
      timers.push(setTimeout(() => setPhase("done"), EXIT_TIME));
    };

    // Lift once the name has finished AND the page has loaded (or MAX_WAIT passed)
    const minTime = new Promise((r) => timers.push(setTimeout(r, MIN_SHOW)));
    const ready = pageLoaded().then(() => !cancelled && setLoaded(true));
    const cap = new Promise((r) => timers.push(setTimeout(r, MAX_WAIT)));
    Promise.all([minTime, Promise.race([ready, cap])]).then(() => {
      // a short beat so the full progress line is visible before lifting
      timers.push(setTimeout(leave, 200));
    });

    // Any key skips the intro
    window.addEventListener("keydown", leave);

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", leave);
      root.classList.remove("intro-lock");
    };
  }, [play]);

  if (phase === "done") return null;

  // Split the name into words and letters so each letter can animate on its own
  let index = 0;
  const words = profile.name.split(" ").map((word) => (
    <span className="intro-word" key={word}>
      {[...word].map((ch) => (
        <span className="intro-char" style={{ "--i": index++ }} key={index}>
          {ch}
        </span>
      ))}
    </span>
  ));

  return (
    <div
      className={`intro ${phase === "out" ? "intro-out" : ""}`}
      onClick={() => window.dispatchEvent(new KeyboardEvent("keydown"))}
      aria-hidden="true"
    >
      <div className="intro-inner">
        <h1 className="intro-name" aria-label={profile.name}>
          {words}
        </h1>
        <p className="intro-role mono">{profile.roles.join(" · ")}</p>
        {/* Thin loading line: creeps forward while loading, fills when ready */}
        <div className="intro-bar">
          <span
            style={{
              // 0% -> 85% slowly while loading, then quickly to 100% when ready
              width: loaded ? "100%" : started ? "85%" : "0%",
              transition: loaded ? "width 0.3s ease" : "width 1.4s cubic-bezier(0.3, 0.7, 0.4, 1)",
            }}
          />
        </div>
      </div>
      <small className="intro-skip mono">Click or press any key to skip</small>
    </div>
  );
};
