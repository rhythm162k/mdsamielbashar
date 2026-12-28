import "./Button.css";

// Renders a link when given an href, otherwise a <button>.
// Variants: "primary" (electric lime pill), "dark" (high-contrast ink pill), "secondary" (outlined pill), "accent" (lime pill for dark surfaces).
export default function Button({
  href,
  variant = "primary",
  children,
  className = "",
  ...rest
}) {
  const cls = `btn btn--${variant} ${className}`.trim();
  return href ? (
    <a className={cls} href={href} {...rest}>
      {children}
    </a>
  ) : (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}
