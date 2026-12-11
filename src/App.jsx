import { useEffect, useRef, useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const pageTitles = {
  home: "AI/ML & Data Science",
  work: "Work",
  about: "About",
  contact: "Contact",
};

const aboutSections = ["experience", "skills", "education", "certifications"];

function App() {
  const [theme, setTheme] = useState(() => {
    return window.localStorage.getItem("theme") === "dark" ? "dark" : "light";
  });
  const [fragment, setFragment] = useState(() => window.location.hash.slice(1));
  const previousFragment = useRef(fragment);
  const mainRef = useRef(null);
  const section = aboutSections.includes(fragment) ? fragment : null;
  const page = section ? "about" : fragment === "projects" ? "work" :
    Object.hasOwn(pageTitles, fragment) ? fragment : "home";

  useEffect(() => {
    const onHashChange = () => setFragment(window.location.hash.slice(1));
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    document.title = `Lukshan Sadeepa | ${pageTitles[page]}`;
    const sectionTarget = section ? document.getElementById(section) : null;
    if (fragment !== previousFragment.current) {
      (sectionTarget ?? mainRef.current)?.focus({ preventScroll: true });
      previousFragment.current = fragment;
    }

    if (sectionTarget) {
      sectionTarget.scrollIntoView({ behavior: "instant" });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [fragment, page, section]);

  useEffect(() => {
    document.documentElement.className = theme;
    window.localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };

  return (
    <>
      <Navbar key={page} page={page} theme={theme} toggleTheme={toggleTheme} />
      <main id="main-content" className={page === "home" ? "home-page" : "inner-page"} tabIndex={-1} ref={mainRef}>
        {page === "home" && (
          <>
            <Hero />
            <Projects preview />
          </>
        )}
        {page === "work" && <Projects />}
        {page === "about" && (
          <>
            <About />
            <Experience />
            <Skills />
            <Education />
            <Certifications />
          </>
        )}
        {page === "contact" && <Contact />}
      </main>
      <Footer />
    </>
  );
}

export default App;
