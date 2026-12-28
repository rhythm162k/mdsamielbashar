import { useRef } from "react";
import useScrollFrame from "../../../hooks/useScrollFrame";
import { prefersReducedMotion } from "../../../utils/motion";
import { PROJECTS, STATEMENT } from "../../../data/content";
import Reveal from "../../ui/Reveal";
import CountUp from "../../ui/CountUp";
import "./Statement.css";

const TOTAL_TESTS = PROJECTS.reduce((sum, p) => {
  const testStat = p.stats.find((s) => /test/i.test(s.label));
  return sum + (testStat ? testStat.to : 0);
}, 0);

const HIGHLIGHTS = [
  { to: TOTAL_TESTS, suffix: "+", label: "Automated API tests" },
  { to: PROJECTS.length, suffix: "", label: "Full-stack projects" },
  { to: 3.72, decimals: 2, suffix: "", label: "CSE GPA / 4.0" },
  { to: 2026, suffix: "", label: "Graduated Jan" },
];

// Mirrors bzmgraphics.com's "Who We Are" editorial band with scroll-brightening prose.
export default function Statement() {
  const ref = useRef(null);
  const words = STATEMENT.split(" ");

  useScrollFrame(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion) return;
      const spans = el.querySelectorAll(".w");
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.min(
        1,
        Math.max(0, (vh * 0.88 - rect.top) / (vh * 0.48 + rect.height)),
      );
      const n = spans.length;
      spans.forEach((span, i) => {
        const t = Math.min(1, Math.max(0, progress * (n + 2) - i));
        span.style.opacity = String(0.2 + 0.8 * t);
      });
    },
    { resize: true },
  );

  return (
    <section className="section statement-section">
      <div className="wrap">
        <div className="statement-head">
          <p className="eyebrow">00 / Who I am</p>
          <span className="statement-rule" aria-hidden="true" />
        </div>

        <p className="statement" ref={ref}>
          {words.map((word, i) => (
            <span className="w" key={i}>
              {word}
              {i < words.length - 1 ? " " : ""}
            </span>
          ))}
        </p>

        <div className="statement-metrics">
          {HIGHLIGHTS.map((m, i) => (
            <Reveal className="metric" key={m.label} delay={i * 70}>
              <div className="metric-n">
                <CountUp to={m.to} decimals={m.decimals ?? 0} suffix={m.suffix} />
              </div>
              <div className="metric-l">{m.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
