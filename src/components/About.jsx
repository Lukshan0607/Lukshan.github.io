function About() {
  return (
    <section id="about" className="about-section">
      <div className="section-header">
        <h1>About</h1>
      </div>

      <div className="about-grid">
        <div className="card about-card">
          <p>
            I’m a Data Science undergraduate at SLIIT with hands-on experience
            in full-stack development, data analytics, and business intelligence.
          </p>
          <p>
            I build responsive web applications with React and Node.js, analyse
            data with Python, and create Power BI dashboards that make findings
            easier to explore.
          </p>
          <p>
            As an AI/ML Intern at Sri Lanka Telecom, I’m helping migrate n8n
            workflows to Python and LangGraph for multi-agent orchestration
            and improving how the React frontend connects to backend AI services.
          </p>
        </div>

        <div className="card about-card skills-summary">
          <h3>Background</h3>
          <ul>
            <li><a href="#experience">Internship experience</a></li>
            <li><a href="#skills">Technical skills</a></li>
            <li><a href="#education">Education</a></li>
            <li><a href="#certifications">Certifications</a></li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
