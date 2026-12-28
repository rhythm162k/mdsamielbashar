import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Fonts are bundled locally with the site (no external font requests):
//   Geist Variable  = primary display + UI + body sans
//   Castoro         = editorial italic serif accent
//   JetBrains Mono  = index numbers, metadata, and code tags

import "@fontsource-variable/geist/wght.css";
import "@fontsource/castoro/400.css";
import "@fontsource/castoro/400-italic.css";
import "@fontsource-variable/jetbrains-mono/wght.css";

import "./styles/tokens.css";
import "./styles/base.css";
import App from "./App";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
