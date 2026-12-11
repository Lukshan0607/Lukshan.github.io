function Experience() {
  return (
    <section id="experience" tabIndex={-1}>
      <div className="section-header">
        <h2>Experience</h2>
      </div>

      <article className="card about-card skills-summary experience-card">
        <header className="experience-heading">
          <div>
            <h3>AI/ML Intern</h3>
            <p>Sri Lanka Telecom (SLT)</p>
          </div>
          <p><time dateTime="2026-11-12">Nov 2026</time> – Present · 6-month internship</p>
        </header>
        <p><strong>Blitz.ai</strong> · AI-powered back-office support system · Team project</p>
        <ul>
          <li>Migrating n8n backend workflows to Python and LangGraph for multi-agent orchestration.</li>
          <li>Improving the React frontend and its integration with backend AI services.</li>
        </ul>
      </article>
    </section>
  );
}

export default Experience;
