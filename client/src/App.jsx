import { useCallback, useState } from "react";
import useTheme from "./hooks/useTheme";
import ScrollProgress from "./components/ui/ScrollProgress";
import SnowOverlay from "./components/ui/SnowOverlay";
import Preloader from "./components/layout/Preloader";
import Nav from "./components/layout/Nav";
import Hero from "./components/sections/Hero/Hero";
import Statement from "./components/sections/Statement/Statement";
import Work from "./components/sections/Work/Work";
import About from "./components/sections/About/About";
import Skills from "./components/sections/Skills/Skills";
import Resume from "./components/sections/Resume/Resume";
import Contact from "./components/sections/Contact/Contact";

const SNOW_KEY = "portfolio-snow";

function getInitialSnow() {
  try {
    return window.localStorage.getItem(SNOW_KEY) !== "off";
  } catch {
    return true;
  }
}

// The whole page, top to bottom. Reorder or remove a line to change the page.
export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [snow, setSnow] = useState(getInitialSnow);

  const toggleSnow = useCallback(() => {
    setSnow((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(SNOW_KEY, next ? "on" : "off");
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  return (
    <>
      <ScrollProgress />
      {snow && <SnowOverlay theme={theme} />}
      <Preloader />
      <Nav
        theme={theme}
        onToggleTheme={toggleTheme}
        snow={snow}
        onToggleSnow={toggleSnow}
      />
      <main>
        <Hero />
        <Statement />
        <Work />
        <About />
        <Skills />
        <Resume />
      </main>
      <Contact />
    </>
  );
}
