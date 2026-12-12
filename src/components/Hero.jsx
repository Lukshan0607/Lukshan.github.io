import profile from "../assets/profile-professional.jpg";
import cv from "../assets/cv.pdf";
import { FaArrowRight, FaDownload, FaGithub, FaLinkedin } from "react-icons/fa";
import { useReducedMotion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

const focusAreas = [
  "Data Science", 1400,
  "Machine Learning", 1400,
  "Full-Stack Development", 1400,
  "Data Science",
];

function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="home" className="hero-section">
      <div className="hero-grid">
        <div className="hero-copy">
          <h1 className="hero-heading">Lukshan Sadeepa</h1>
          <p className="hero-intro">
            I study Data Science at SLIIT and build machine learning models,
            multi-agent workflows, and web applications that put them to use.
          </p>
          <p className="hero-focus">
            <span className="sr-only">Data Science, Machine Learning, and Full-Stack Development</span>
            <span aria-hidden="true">
              {reduceMotion ? "Data Science" : (
                <TypeAnimation
                  sequence={focusAreas}
                  speed={55}
                  deletionSpeed={70}
                  cursor={false}
                  wrapper="span"
                  className="hero-typing"
                />
              )}
            </span>
          </p>
          <div className="hero-actions">
            <a href="#work" className="btn btn-primary">
              View projects <FaArrowRight aria-hidden="true" />
            </a>
            <a href={cv} className="btn btn-secondary" download>
              <FaDownload aria-hidden="true" /> Download CV
            </a>
          </div>
          <div className="hero-socials">
            <a href="https://github.com/Lukshan0607" target="_blank" rel="noreferrer">
              <FaGithub aria-hidden="true" /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/lukshan-karunarathna-219b58320/" target="_blank" rel="noreferrer">
              <FaLinkedin aria-hidden="true" /> LinkedIn
            </a>
          </div>
        </div>

        <img src={profile} alt="Portrait of Lukshan Sadeepa" className="hero-photo" />
      </div>
    </section>
  );
}

export default Hero;
