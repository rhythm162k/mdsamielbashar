import "./ArrowLink.css";

export default function ArrowLink({ href, children, className = "" }) {
  const external = typeof href === "string" && href.startsWith("http");
  return (
    <a
      className={`arrow-link ${className}`.trim()}
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span className="arrow-link-label">{children}</span>
      <span className="arrow-link-icon" aria-hidden="true">
        {external ? "↗" : "→"}
      </span>
    </a>
  );
}
