import "./Blobs.css";

// Ambient radial glows inspired by bzmgraphics.com's soft chartreuse-lime washes.
export default function Blobs({ variant = "hero" }) {
  return (
    <div className={`blobs blobs--${variant}`} aria-hidden="true">
      <span className="blob b1" />
      <span className="blob b2" />
      <span className="blob b3" />
    </div>
  );
}
