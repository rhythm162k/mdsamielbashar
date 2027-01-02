import { prefersReducedMotion } from "../../utils/motion";
import "./ThemeToggle.css";

function SnowflakeIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 2v20M4.93 7l14.14 10M19.07 7 4.93 17" />
      <path d="m9.5 4.5 2.5 2.5 2.5-2.5M9.5 19.5 12 17l2.5 2.5" />
      <path d="m4.5 10.5 3-.8-.8-3M19.5 13.5l-3 .8.8 3" />
      <path d="m19.5 10.5-3-.8.8-3M4.5 13.5l3 .8-.8 3" />
    </svg>
  );
}

export default function SnowToggle({
  enabled,
  onToggle,
  showLabel = false,
  className = "",
}) {
  if (prefersReducedMotion) return null;

  const label = enabled ? "Turn snow off" : "Turn snow on";

  return (
    <button
      type="button"
      className={`snow-toggle ${enabled ? "is-on" : ""} ${
        showLabel ? "theme-toggle--labeled" : ""
      } ${className}`.trim()}
      onClick={onToggle}
      aria-label={label}
      aria-pressed={enabled}
      title={label}
    >
      <span className="theme-toggle-icon">
        <SnowflakeIcon />
      </span>
      {showLabel && (
        <span className="theme-toggle-text">
          {enabled ? "Snow on" : "Snow off"}
        </span>
      )}
    </button>
  );
}
