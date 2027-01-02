import { useEffect, useState } from "react";
import useScrollFrame from "../../hooks/useScrollFrame";
import { IMAGES } from "../../data/images";
import { NAV_LINKS, PROFILE } from "../../data/content";
import ThemeToggle from "../ui/ThemeToggle";
import SnowToggle from "../ui/SnowToggle";
import "./Nav.css";

export default function Nav({ theme, onToggleTheme, snow, onToggleSnow }) {
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useScrollFrame(() => {
    setSolid(window.scrollY > 18);
    let current = "";
    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.42) {
        current = id;
      }
    });
    setActive(current);
  });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth > 860 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header
        className={`nav ${solid && !open ? "solid" : ""} ${open ? "open" : ""}`}
      >
        <div className="wrap nav-in">
          <a href="#top" className="brand" onClick={close}>
            {IMAGES.logo ? (
              <img src={IMAGES.logo} alt="" className="brand-img" />
            ) : (
              <span className="logo-slot">R</span>
            )}
            <span className="brand-name">{PROFILE.short}</span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            {NAV_LINKS.map(({ id, label }) => (
              <a key={id} href={`#${id}`} className={active === id ? "on" : ""}>
                {label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <SnowToggle enabled={snow} onToggle={onToggleSnow} />
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />

            <button
              type="button"
              className="menu-btn"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              <span className="menu-btn-label">{open ? "Close" : "Menu"}</span>
              <span className="menu-btn-bars" aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen editorial drawer outside <header> so backdrop-filter never traps it */}
      <div
        id="mobile-menu"
        className={`menu ${open ? "open" : ""}`}
        aria-hidden={!open}
      >
        <nav className="menu-nav" aria-label="Mobile">
          {NAV_LINKS.map(({ id, label }, i) => (
            <a
              key={id}
              href={`#${id}`}
              style={{ "--i": i }}
              onClick={close}
              tabIndex={open ? 0 : -1}
            >
              <span className="menu-idx">0{i + 1}</span>
              <span className="menu-label">{label}</span>
              <span className="menu-arrow" aria-hidden="true">
                →
              </span>
            </a>
          ))}
        </nav>

        <div className="menu-foot">
          <div className="menu-toggles">
            <ThemeToggle
              theme={theme}
              onToggle={onToggleTheme}
              showLabel
              className="menu-theme"
            />
            <SnowToggle
              enabled={snow}
              onToggle={onToggleSnow}
              showLabel
              className="menu-theme"
            />
          </div>
          <div className="menu-socials">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={open ? 0 : -1}
            >
              GitHub ↗
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={open ? 0 : -1}
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
