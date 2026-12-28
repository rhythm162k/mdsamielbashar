import { useRef } from "react";
import useScrollFrame from "../../../hooks/useScrollFrame";
import { prefersReducedMotion } from "../../../utils/motion";
import { AVAILABLE, HERO, PROFILE } from "../../../data/content";
import Button from "../../ui/Button";
import Ticker from "../../ui/Ticker";
import "./Hero.css";

export default function Hero() {
  const inner = useRef(null);

  // Subtle scroll drift and fade as the visitor scrolls past the hero.
  useScrollFrame(() => {
    const el = inner.current;
    if (!el || prefersReducedMotion) return;
    const h = window.innerHeight;
    const y = Math.min(window.scrollY, h);
    const p = y / h;
    el.style.transform = `translate3d(0, ${y * 0.16}px, 0) scale(${1 - p * 0.04})`;
    el.style.opacity = String(Math.max(0, 1 - p * 1.18));
  });

  return (
    <section className="hero" id="top">
      <div className="hero-grid" aria-hidden="true" />

      <div className="wrap hero-wrap">
        <div className="hero-inner" ref={inner}>
          <div className="hero-meta">
            <p className="hero-pill">
              <span>{AVAILABLE.open ? AVAILABLE.label : "Full-Stack Software Engineer"}</span>
            </p>
            <span className="hero-loc">{PROFILE.location}</span>
          </div>

          <h1 className="hero-title">
            <span className="line">
              <span className="line-in" style={{ "--i": 0 }}>
                {HERO.line1}
              </span>
            </span>
            <span className="line">
              <span className="line-in hero-accent" style={{ "--i": 1 }}>
                <span className="serif-italic">{HERO.line2}</span>
              </span>
            </span>
          </h1>

          <div className="hero-bottom">
            <div className="hero-copy">
              <p className="hero-name">{PROFILE.name}</p>
              <p className="hero-sub">{HERO.sub}</p>
            </div>

            <div className="hero-cta">
              <Button href="#work" variant="primary">
                View my work <span className="btn-arrow" aria-hidden="true">↗</span>
              </Button>
              <Button href="#contact" variant="secondary">
                Get in touch
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-ticker">
        <Ticker />
      </div>
    </section>
  );
}
