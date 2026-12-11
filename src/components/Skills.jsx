const skillGroups = [
  {
    title: "Programming",
    skills: ["Python", "SQL", "Java", "JavaScript", "TypeScript", "R"],
  },
  {
    title: "AI / ML",
    skills: [
      "Agentic AI", "LLM integration", "LangGraph", "LangChain", "RAG",
      "scikit-learn", "Classification", "Regression", "Model evaluation",
    ],
  },
  {
    title: "Data Science & Engineering",
    skills: [
      "Pandas", "NumPy", "EDA", "Feature engineering", "ETL",
      "Data warehousing", "Dimensional modeling", "Power BI", "Excel",
    ],
  },
  {
    title: "Software & APIs",
    skills: [
      "FastAPI", "Flask", "React.js", "Spring Boot", "Node.js", "REST APIs",
      "WebSockets", "JWT",
    ],
  },
  {
    title: "Databases & Tools",
    skills: [
      "PostgreSQL", "MySQL", "MongoDB", "SQL Server", "Git",
      "GitHub Actions", "Docker", "n8n",
    ],
  },
];

function Skills() {
  return (
    <section id="skills" className="skills-section" tabIndex={-1}>
      <div className="section-header">
        <h2>Technical Skills</h2>
      </div>

      <div className="projects-grid">
        {skillGroups.map(({ title, skills }) => (
          <div className="card skill-group" key={title}>
            <h3>{title}</h3>
            <div className="project-badges">
              {skills.map((skill) => (
                <span className="project-badge" key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
