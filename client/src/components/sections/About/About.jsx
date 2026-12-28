import { EDUCATION } from "../../../data/content";
import { IMAGES } from "../../../data/images";
import Reveal from "../../ui/Reveal";
import Media from "../../ui/Media";
import "./About.css";

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="wrap about">
        <div className="about-photo">
          <div className="about-frame">
            <Media
              src={IMAGES.portrait}
              label="Md. Sami-El Bashar Rhythm portrait"
              ratio="4 / 5"
              tilt
              reveal
            />
          </div>
          <div className="about-badge">
            <span className="about-badge-k">B.Sc. CSE · 2026</span>
            <span className="about-badge-v">3.72 / 4.0 GPA</span>
          </div>
        </div>

        <div className="about-content">
          <Reveal>
            <p className="eyebrow">02 / Education &amp; Background</p>
            <h2 className="h2 about-title">
              {EDUCATION.degree.replace("Computer Science & Engineering", "")}
              <span className="serif-italic">
                Computer Science &amp; Engineering
              </span>
            </h2>
            <p className="school">{EDUCATION.school}</p>
          </Reveal>

          <Reveal as="dl" className="facts" delay={90}>
            {EDUCATION.facts.map(([label, value], i) => (
              <div className="fact" key={label}>
                <dt>
                  <span className="fact-idx">0{i + 1}</span>
                  <span>{label}</span>
                </dt>
                <dd>{value}</dd>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
