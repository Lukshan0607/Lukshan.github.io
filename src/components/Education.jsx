function Education() {
  const education = [
    {
      title: "BSc (Hons) in Data Science",
      institute:
        "Sri Lanka Institute of Information Technology (SLIIT)",
      period: "2023 - Present",
      description:
        "Currently pursuing a degree in Data Science with focus on Data Analytics, Machine Learning, Business Intelligence, and Software Engineering."
    },
    {
      title: "G.C.E Advanced Level",
      institute: "Mathematics Stream",
      period: "Completed",
      description:
        "Studied Combined Mathematics, Physics, and Chemistry."
    },
    {
      title: "G.C.E Ordinary Level",
      institute: "Secondary Education",
      period: "Completed",
      description:
        "Successfully completed secondary education."
    }
  ];

  return (
    <section id="education" tabIndex={-1}>
      <h2>Education</h2>

      <div className="projects-grid">
        {education.map((item) => (
          <article className="card" key={item.title}>
            <h3>{item.title}</h3>

            <p className="card-kicker">{item.institute}</p>

            <p className="card-period">{item.period}</p>

            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Education;