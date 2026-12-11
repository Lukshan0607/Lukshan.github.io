function About() {
  return (
    <section id="about" className="about-section">
      <div className="section-header">
        <h2>About</h2>
      </div>

      <div className="about-grid">
        <div className="card about-card">
          <p>
            I’m pursuing a BSc (Hons) in Data Science at SLIIT. My project work
            spans predictive modelling, data engineering, and full-stack development.
          </p>
          <p>
            My coursework includes comparing classification models for airline
            delay risk, a team project on warehouse robot coordination,
            and an analysis of Bangkok’s short-term rental market.
          </p>
        </div>

        <div className="card about-card skills-summary">
          <h3>Background</h3>
          <ul>
            <li><a href="#experience">Internship experience</a></li>
            <li><a href="#education">Education</a></li>
            <li><a href="#certifications">Certifications</a></li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
