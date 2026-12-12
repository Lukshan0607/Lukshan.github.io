import { FaArrowRight, FaGithub, FaLinkedin, FaFileExcel, FaDatabase, FaMicrosoft, FaChartBar } from "react-icons/fa";
import {
  SiMongodb,
  SiExpress,
  SiReact,
  SiNodedotjs,
  SiPython,
  SiStreamlit,
  SiR,
  SiBootstrap,
  SiMysql,
  SiPhp,
  SiFigma,
  SiKotlin,
  SiAndroidstudio
} from "react-icons/si";
import airlineDelay from "../assets/projects/airline-delay.webp";
import wareFlow from "../assets/projects/wareflow.webp";
import wareFlowVideo from "../assets/projects/wareflow-demo.mp4";
import studentPerformance from "../assets/projects/student-performance.webp";
import businessAnalytics from "../assets/projects/business-analytics.webp";
import olistSales from "../assets/projects/olist-sales.webp";
import airbnbAnalysis from "../assets/projects/airbnb-analysis.webp";
import employeeTrust from "../assets/projects/employee-trust.webp";
import smartCampus from "../assets/projects/smart-campus.webp";
import ecoCycle from "../assets/projects/eco-cycle.webp";
import habitGo from "../assets/projects/habitgo.webp";
import aiTherapist from "../assets/projects/ai-therapist.webp";
import hotelEase from "../assets/projects/hotelease.webp";
import eventPlanning from "../assets/projects/event-planning.webp";
import mrTaxi from "../assets/projects/mr-taxi.webp";

function Projects({ preview = false }) {
  const iconMap = {
    MongoDB: SiMongodb,
    Express: SiExpress,
    React: SiReact,
    "Node.js": SiNodedotjs,
    Python: SiPython,
    Streamlit: SiStreamlit,
    R: SiR,
    Bootstrap: SiBootstrap,
    MySQL: SiMysql,
    PHP: SiPhp,
    Figma: SiFigma,
    "React Native": SiReact,
    "Power BI": FaChartBar,
    Excel: FaFileExcel,
    "Visual Studio": FaMicrosoft,
    "SQL Server": FaDatabase,
    "SQL Management Studio": FaDatabase,
    Kotlin: SiKotlin,
    "Android Studio": SiAndroidstudio
  };

  const projects = [
    {
      title: "Airline Delay Risk Prediction",
      tags: ["Year 3, Semester 2", "Four-member team", "Fundamentals of Data Mining"],
      stack: ["Python", "scikit-learn", "Flask"],
      description:
        "Compared four classification models and built a Flask web app that uses a random forest to estimate monthly arrival delay risk for airlines at U.S. airports.",
      github: "https://github.com/chanakaekanayaka/FDM_Airline_Delay_Project",
      image: airlineDelay
    },
    {
      title: "WareFlow AI",
      tags: ["Year 3, Semester 2", "Four-member team", "Agentic AI"],
      stack: ["Python", "LangGraph", "FastAPI", "React", "Qdrant"],
      description:
        "Built a multi-agent system for a simulated warehouse robot fleet. Agents assign orders, respond to operational exceptions, and check operating procedures using retrieval-augmented generation. A live dashboard shows fleet activity.",
      github: "https://github.com/PasanUdara/WareFlowAI",
      linkedin: "https://lnkd.in/p/gEny6uRk",
      image: wareFlow,
      video: wareFlowVideo
    },
    {
      title: "Student Performance Analytics (Individual Project)",
      tags: ["Python", "pandas", "scikit-learn", "Streamlit"],
      stack: ["Python", "Streamlit"],
      description:
        "Analyzed student performance data, built predictive models, and generated actionable insights for academic improvement.",
      github: "https://github.com/Lukshan0607/Student-Performance-Analytics",
      image: studentPerformance
    },
    {
      title: "Business Analytical Project",
      tags: ["Power BI", "SQL Server", "Excel", "Visual Studio"],
      stack: ["Power BI", "Excel", "Visual Studio", "SQL Server"],
      description:
        "Delivered business intelligence dashboards and analytics reports for data-driven decision making.",
      image: businessAnalytics
    },
    {
      title: "Olist E-Commerce Sales Analysis",
      tags: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Power BI", "SQL"],
      stack: ["Python", "Power BI"],
      description:
        "Analyzed Brazilian Olist e-commerce data, built ETL workflows, and developed dashboards that highlight sales performance, customer behavior, and operational trends.",
      github: "https://github.com/Lukshan0607/olist-analyst-project",
      image: olistSales
    },
    {
      title: "Airbnb Data Analysis",
      tags: ["Data Engineering", "Market Analysis"],
      stack: ["Python", "DuckDB", "XGBoost"],
      description:
        "Built a data pipeline and dimensional model for Bangkok short-term rental listings, then analysed occupancy, neighbourhood demand, and pricing.",
      github: "https://github.com/Lukshan0607/airbnb-analysis",
      linkedin: "https://www.linkedin.com/posts/lukshan-karunarathna-219b58320_datascience-machinelearning-python-ugcPost-7480214120391155712-thQ0/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFFUEDUB5UZTuKrIdEtH2h--dEoFm9-gYzM",
      image: airbnbAnalysis
    },
    {
      title: "HR Analytical Research Project",
      tags: ["R", "Statistics", "Employee Trust"],
      stack: ["R"],
      description:
        "Analyzed employee trust and engagement data, producing statistical insights for transparent HR decision-making.",
      github: "https://github.com/Lukshan0607/employee-trust-statistical-analysis-y3-s1",
      linkedin: "https://www.linkedin.com/posts/lukshan-karunarathna-219b58320_datascience-statisticalmodeling-employeeengagement-ugcPost-7455539518390259713-zvbX/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFFUEDUB5UZTuKrIdEtH2h--dEoFm9-gYzM",
      image: employeeTrust
    },
    {
      title: "Smart Campus Web Application (Group Project)",
      tags: ["Facility Booking", "Maintenance"],
      stack: ["Spring Boot", "React", "MySQL"],
      description:
        "Developed a campus operations hub for booking rooms, labs, and equipment, reporting maintenance incidents, and managing requests by role.",
      github: "https://github.com/Lukshan0607/it3030-paf-2026-smart-campus-group-115",
      image: smartCampus
    },
    {
      title: "Eco Cycle – Plastic Bottle Recycling System",
      tags: ["MERN", "Sustainability", "Recycling"],
      stack: ["MongoDB", "Express", "React", "Node.js"],
      description:
        "Created a MERN stack recycling platform for inventory, collection, and recycling workflows.",
      github: "https://github.com/Lukshan0607/ECO-CYCLE",
      linkedin: "https://www.linkedin.com/posts/lukshan-karunarathna-219b58320_mernstack-mongodb-reactjs-ugcPost-7473270350236196864-K6BS/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFFUEDUB5UZTuKrIdEtH2h--dEoFm9-gYzM",
      image: ecoCycle
    },
    {
      title: "HabitGo Mobile Application",
      tags: ["Kotlin", "Android Studio", "Mobile", "Habits"],
      stack: ["Kotlin", "Android Studio"],
      description:
        "Developed a mobile habit tracking app using Kotlin and Android Studio to help users build healthy routines and monitor progress.",
      github: "https://github.com/Lukshan0607/MAD_Lab3",
      image: habitGo
    },
    {
      title: "AIT Wellness Companion UI",
      tags: ["UI Design", "Wellness"],
      stack: ["Android Studio", "Android XML"],
      description:
        "Designed Android screens for a wellness companion concept, including a conversation interface, mood check-ins, and screen navigation.",
      github: "https://github.com/Lukshan0607/MAD_Lab2",
      image: aiTherapist
    },
    {
      title: "Hotel Booking Mobile App UI Design (HotelEase)",
      tags: ["UI Design", "Figma", "Mobile"],
      stack: ["Figma"],
      description:
        "Designed a modern hotel booking app experience with clean UI and simple booking workflows.",
      github: "https://github.com/Lukshan0607/MAD_Lab1",
      image: hotelEase
    },
    {
      title: "Online Event Planning System",
      tags: ["Java", "Bootstrap", "MySQL", "Events"],
      stack: ["Java", "Bootstrap", "MySQL"],
      description:
        "Developed an event planning management system with user management and database-driven scheduling.",
      image: eventPlanning
    },
    {
      title: "Mr Taxi – Car Rental Web Application",
      tags: ["PHP", "MySQL", "Booking", "Cars"],
      stack: ["PHP", "MySQL"],
      description:
        "Built a complete car rental web application with responsive frontend and backend booking management.",
      github: "https://github.com/Shalitha-Lakshan/IWT-Project",
      image: mrTaxi
    }
  ];
  const visibleProjects = preview ? projects.slice(0, 3) : projects;
  const Heading = preview ? "h2" : "h1";
  const ProjectTitle = preview ? "h3" : "h2";

  return (
    <section id={preview ? "selected-work" : "projects"} className="projects-section">
      <div className="section-header projects-heading">
        <Heading>{preview ? "Selected Work" : "Featured Work"}</Heading>
        {preview && (
          <a href="#work" className="all-projects-link">
            All projects <FaArrowRight aria-hidden="true" />
          </a>
        )}
      </div>

      <div className="projects-grid">
        {visibleProjects.map((project) => (
          <article
            className="project-card"
            key={project.title}
          >
            {project.video ? (
              <div className="project-card-image-wrapper">
                <video
                  aria-label={`${project.title} demo`}
                  className="project-card-image project-card-video"
                  controls
                  playsInline
                  preload="none"
                  poster={project.image}
                >
                  <source src={project.video} type="video/mp4" />
                  <a href={project.video}>Open the demo video</a>
                </video>
              </div>
            ) : project.image && <div className="project-card-image-wrapper">
              <img
                src={project.image}
                alt=""
                loading="lazy"
                decoding="async"
                className="project-card-image"
              />
            </div>}

            <ProjectTitle className="project-title">{project.title}</ProjectTitle>
            <p className="project-description">{project.description}</p>

            {project.stack && (
              <div className="project-stack-list">
                {project.stack.map((stackItem) => {
                  const Icon = iconMap[stackItem];
                  return (
                    <span key={stackItem} className="project-stack-item">
                      {Icon && <Icon aria-hidden="true" />}
                      {stackItem}
                    </span>
                  );
                })}
              </div>
            )}

            <div className="project-badges">
              {project.tags.filter((tag) => !project.stack.some(
                (tool) => tool.toLowerCase() === tag.toLowerCase()
              )).map((tag, idx) => (
                <span key={idx} className="project-badge">
                  {tag}
                </span>
              ))}
            </div>

            <div className="project-actions">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  <FaGithub />
                  GitHub
                </a>
              )}
              {project.linkedin && (
                <a
                  href={project.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link linkedin-link"
                >
                  <FaLinkedin />
                  LinkedIn
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link project-link-accent"
                >
                  Live Demo
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
