import { useId, useState } from "react";
import CountUp from "../../ui/CountUp";

export default function Project({
  project: p,
  index = 0,
  active,
  nextName,
  onActivate,
  onNext,
}) {
  const panelId = useId();
  const extraId = useId();
  const [detailsOpen, setDetailsOpen] = useState(false);
  const num = String(index + 1).padStart(2, "0");

  return (
    <article
      className={`project-panel ${active ? "is-active" : ""}`}
      onMouseEnter={() => {
        if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
          onActivate();
        }
      }}
      onClick={() => {
        if (!active) onActivate();
      }}
    >
      {/* Background image faintly revealed on resting panels; full scrim keeps text crisp */}
      <div className="panel-bg" aria-hidden="true">
        <img src={p.image} alt="" loading="lazy" decoding="async" />
        <div className="panel-scrim" />
      </div>

      <div className="panel-top">
        <button
          type="button"
          className="panel-trigger"
          aria-expanded={active}
          aria-controls={panelId}
          aria-label={`${p.name} — ${active ? "expanded" : "expand project"}`}
          onClick={(e) => {
            e.stopPropagation();
            onActivate();
          }}
        >
          <span className="panel-num">{num}</span>
        </button>

        <button
          type="button"
          className="panel-arrow"
          aria-label={`Next project: ${nextName}`}
          title={`Next: ${nextName}`}
          tabIndex={active ? 0 : -1}
          aria-hidden={!active}
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
        >
          →
        </button>
      </div>

      <div className="panel-body">
        <p className="panel-meta">
          <span>{p.date}</span>
          {p.status && <span className="panel-status"> · {p.status}</span>}
        </p>

        <h3 className="panel-title">{p.name}</h3>

        <div className="panel-expand" id={panelId}>
          <div className="panel-expand-inner">
            <div className="panel-content-grid">
              <div className="panel-text">
                <p className="panel-tag">{p.tagline}</p>

                <button
                  type="button"
                  className="panel-more-btn"
                  aria-expanded={detailsOpen}
                  aria-controls={extraId}
                  onClick={(e) => {
                    e.stopPropagation();
                    setDetailsOpen((prev) => !prev);
                  }}
                >
                  <span>{detailsOpen ? "See less" : "See more"}</span>
                  <span className="panel-more-icon" aria-hidden="true">
                    {detailsOpen ? "−" : "+"}
                  </span>
                </button>

                <div
                  id={extraId}
                  className={`panel-extra ${detailsOpen ? "is-open" : ""}`}
                >
                  <div className="panel-extra-inner">
                    <div className="panel-stats">
                      {p.stats.map((s) => (
                        <div className="panel-stat" key={s.label}>
                          <div className="panel-stat-n">
                            <CountUp
                              to={s.to}
                              prefix={s.prefix}
                              suffix={s.suffix}
                              decimals={s.decimals}
                            />
                          </div>
                          <div className="panel-stat-l">{s.label}</div>
                        </div>
                      ))}
                    </div>

                    <ul className="panel-points">
                      {p.points.map((text, i) => (
                        <li key={i}>{text}</li>
                      ))}
                    </ul>

                    <div className="panel-tags" aria-label="Technologies">
                      {p.tags.slice(0, 6).map((t) => (
                        <span className="panel-tag-item" key={t}>
                          <i aria-hidden="true" />
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="panel-links">
                  <a
                    className="panel-link"
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span>{p.liveLabel ?? "Live demo"}</span>
                    <span aria-hidden="true">→</span>
                  </a>
                  {p.repo && (
                    <a
                      className="panel-link panel-link--muted"
                      href={p.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span>GitHub</span>
                      <span aria-hidden="true">→</span>
                    </a>
                  )}
                </div>
              </div>

              <div className="panel-shot">
                <img
                  src={p.image}
                  alt={`${p.name} screenshot`}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
