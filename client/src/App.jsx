import useTheme from "./hooks/useTheme";
import ScrollProgress from "./components/ui/ScrollProgress";
import Preloader from "./components/layout/Preloader";
import Nav from "./components/layout/Nav";
import Hero from "./components/sections/Hero/Hero";
import Statement from "./components/sections/Statement/Statement";
import Work from "./components/sections/Work/Work";
import About from "./components/sections/About/About";
import Skills from "./components/sections/Skills/Skills";
import Resume from "./components/sections/Resume/Resume";
import Contact from "./components/sections/Contact/Contact";

// The whole page, top to bottom. Reorder or remove a line to change the page.
export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <ScrollProgress />
      <Preloader />
      <Nav theme={theme} onToggleTheme={toggleTheme} />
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
