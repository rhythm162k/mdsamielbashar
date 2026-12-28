import { useState } from "react";
import { PROJECTS } from "../../../data/content";
import Reveal from "../../ui/Reveal";
import Project from "./Project";
import "./Work.css";

export default function Work() {
  const [active, setActive] = useState(0);

  return (
    <section className="section alt work" id="work">
      <div className="wrap">
        <Reveal className="work-head">
          <div>
            <p className="eyebrow">01 / Selected Archive</p>
            <h2 className="h2 work-title">
              Things I&apos;ve <span className="serif-italic">built.</span>
            </h2>
          </div>
          <p className="work-intro">
            End-to-end applications built with automated testing, structured
            data models, and measured backend performance.
          </p>
        </Reveal>
      </div>

      {/* Horizontal expanding accordion panels mirroring bzmgraphics.com's Services strip */}
      <div className="work-list">
        {PROJECTS.map((project, index) => {
          const nextIndex = (index + 1) % PROJECTS.length;
          return (
            <Project
              key={project.name}
              project={project}
              index={index}
              active={active === index}
              nextName={PROJECTS[nextIndex].name}
              onActivate={() => setActive(index)}
              onNext={() => setActive(nextIndex)}
            />
          );
        })}
      </div>
    </section>
  );
}
