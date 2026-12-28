import { useRef } from "react";
import useScrollFrame from "../../hooks/useScrollFrame";
import "./ScrollProgress.css";

// Fixed 3px electric-lime progress bar at the very top of the viewport (mirrors bzmgraphics.com).
export default function ScrollProgress() {
  const bar = useRef(null);

  useScrollFrame(
    () => {
      const el = bar.current;
      if (!el) return;
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      el.style.transform = `scaleX(${progress})`;
    },
    { resize: true },
  );

  return (
    <div className="scroll-progress" aria-hidden="true">
      <div className="scroll-progress-bar" ref={bar} />
    </div>
  );
}
