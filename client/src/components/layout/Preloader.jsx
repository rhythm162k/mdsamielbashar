import { useEffect, useLayoutEffect, useState } from "react";
import { PROFILE } from "../../data/content";
import { prefersReducedMotion } from "../../utils/motion";
import "./Preloader.css";

const KEY = "preloader-seen";
const HOLD_MS = 1200;
const EXIT_MS = 850;

const alreadySeen = () => {
  try {
    return sessionStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
};

export default function Preloader() {
  const [phase, setPhase] = useState(() =>
    prefersReducedMotion || alreadySeen() ? "done" : "show",
  );

  useLayoutEffect(() => {
    const root = document.documentElement;
    if (phase === "show") {
      root.classList.add("is-loading");
      root.style.overflow = "hidden";
    } else if (phase === "leaving") {
      root.classList.remove("is-loading");
    } else {
      root.classList.remove("is-loading");
      root.style.overflow = "";
    }
  }, [phase]);

  useEffect(() => {
    if (phase === "show") {
      const t = setTimeout(() => setPhase("leaving"), HOLD_MS);
      return () => clearTimeout(t);
    }
    if (phase === "leaving") {
      const t = setTimeout(() => {
        try {
          sessionStorage.setItem(KEY, "1");
        } catch {
          /* ignore */
        }
        setPhase("done");
      }, EXIT_MS);
      return () => clearTimeout(t);
    }
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div
      className={`preloader ${phase === "leaving" ? "leaving" : ""}`}
      role="status"
      aria-label="Loading"
    >
      <div className="preloader-inner">
        <p className="preloader-name" aria-hidden="true">
          {[...PROFILE.short.toUpperCase()].map((ch, i) => (
            <span key={i} style={{ "--i": i }}>
              {ch}
            </span>
          ))}
        </p>
        <div className="preloader-track" aria-hidden="true">
          <span className="preloader-bar" />
        </div>
        <p className="preloader-caption" aria-hidden="true">
          Full-Stack Software Engineer
        </p>
      </div>
    </div>
  );
}
