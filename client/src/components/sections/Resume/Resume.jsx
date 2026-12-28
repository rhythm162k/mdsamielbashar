import { RESUME } from "../../../data/content";
import Reveal from "../../ui/Reveal";
import Button from "../../ui/Button";
import "./Resume.css";

export default function Resume() {
  return (
    <section className="section resume-section" id="resume">
      <div className="wrap">
        <Reveal className="resume-card">
          <div className="resume-copy">
            <p className="eyebrow resume-eyebrow">04 / Curriculum Vitae</p>
            <h2 className="h2 resume-title">
              Resume <span className="serif-italic">&amp; CV.</span>
            </h2>
            <p className="resume-sub">
              One clean page covering my education, shipped projects, testing
              metrics, and technical stack.
            </p>
          </div>
          <div className="resume-actions">
            <Button
              href={RESUME.file}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
            >
              View resume <span className="btn-arrow" aria-hidden="true">↗</span>
            </Button>
            <Button
              href={RESUME.file}
              download={RESUME.downloadName}
              variant="on-dark"
            >
              Download PDF
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
