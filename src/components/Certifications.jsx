function Certifications() {
  const certifications = [
    {
      title: "Dean's List - SLIIT",
      issuer: "Sri Lanka Institute of Information Technology",
      description:
        "Awarded for outstanding academic performance during 1st Year - 1st Semester."
    },
    {
      title: "Python for Beginners",
      issuer: "University of Moratuwa",
      description: "Certificate ID: HA12S9Kb58"
    },
    {
      title: "Web Design for Beginners",
      issuer: "University of Moratuwa",
      description: "Certificate ID: FLXNbMyy8H"
    },
    {
      title: "MongoDB Atlas Administrator Path",
      issuer: "MongoDB",
      description: "Successfully completed the course."
    }
  ];

  return (
    <section id="certifications" tabIndex={-1}>
      <h2>Certifications & Achievements</h2>

      <div className="projects-grid">
        {certifications.map((cert) => (
          <article className="card" key={cert.title}>
            <h3>{cert.title}</h3>

            <p className="card-kicker">{cert.issuer}</p>

            <p>{cert.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Certifications;