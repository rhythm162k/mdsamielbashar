import { TICKER } from "../../data/content";
import "./Ticker.css";

// Endless horizontal ticker docked at the bottom of the hero (mirrors bzmgraphics.com).
export default function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {[0, 1, 2, 3].map((copy) => (
          <ul className="ticker-set" key={copy}>
            {TICKER.map((item) => (
              <li key={item}>
                <span>{item}</span>
                <i className="ticker-dot" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
