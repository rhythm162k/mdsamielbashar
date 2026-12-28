import { useState } from "react";
import { SKILLS } from "../../../data/content";
import Reveal from "../../ui/Reveal";
import "./Skills.css";

// Mirrors bzmgraphics.com's "01 → Capabilities / Our Services" editorial index layout.
export default function Skills() {
  const [active, setActive] = useState(0);

  return (
    <section className="section alt skills-section" id="skills">
      <div className="wrap skills-layout">
        <div className="skills-side">
          <Reveal>
            <p className="eyebrow">03 / Capabilities</p>
            <h2 className="h2 skills-title">
              What I <span className="serif-italic">work with.</span>
            </h2>
            <p className="skills-sub">
              Core tools, languages, and engineering practices I use to design,
              test, and deploy reliable full-stack software.
            </p>
          </Reveal>
        </div>

        <div className="skills-list">
          {SKILLS.map(([category, items], i) => {
            const isOpen = active === i;
            return (
              <Reveal
                className={`skill-row ${isOpen ? "is-active" : ""}`}
                key={category}
                delay={i * 40}
              >
                <button
                  type="button"
                  className="skill-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setActive(isOpen ? -1 : i)}
                  onMouseEnter={() => setActive(i)}
                >
                  <span className="skill-num">
                    {String(i + 1).padStart(2, "0")} →
                  </span>
                  <span className="skill-cat">{category}</span>
                  <span className="skill-count">{items.length}</span>
                </button>

                <div className="skill-items">
                  {items.map((item) => (
                    <span className="skill-chip" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
