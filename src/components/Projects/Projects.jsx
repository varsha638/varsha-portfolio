import "./Projects.css";
import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";

const projects = [
  {
    title: "Smart HR Dashboard",
    type: "Full Stack HR Management System",
    description:
      "A role-based HR dashboard for managing employees, attendance, tasks, leave requests, reports, and analytics.",
    contribution: [
      "Dashboard UI",
      "JWT Authentication",
      "Employee CRUD",
      "Leave & Attendance Flow",
    ],
    tech: ["React", "Node.js", "Express", "MySQL"],
    github: "https://github.com/varsha638/smart-hr-dashboard",
  },
  {
    title: "Medical Dashboard System",
    type: "Full Stack Doctor Dashboard",
    description:
      "A doctor dashboard built for patient management, doctor assignment, role-based access, media upload, and backend processing.",
    contribution: [
      "Patient Management UI",
      "Role-Based Access",
      "API Integration",
      "Docker Setup",
    ],
    tech: ["React", "Node.js", "PostgreSQL", "Prisma"],
    github: "https://github.com/varsha638/medical-dashboard-system",
  },
  {
    title: "Calories Burnt Prediction",
    type: "Machine Learning Web App",
    description:
      "A machine learning app that predicts calories burnt using user health metrics through FastAPI and Streamlit.",
    contribution: [
      "Prediction UI",
      "FastAPI Integration",
      "ML Model Usage",
      "Clean Project Structure",
    ],
    tech: ["Python", "FastAPI", "Streamlit", "Scikit-learn"],
    github: "https://github.com/varsha638/calories-burnt-prediction",
  },
];

function Projects() {
  return (
    <section className="projects" id="projects">
      <p className="section-subtitle">Projects</p>
      <h2>Featured Projects</h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <article className="project-card" key={index}>
            <div className="project-top">
              <span className="project-index">0{index + 1}</span>
              <span className="project-type">{project.type}</span>
            </div>

            <h3>{project.title}</h3>
            <p className="project-description">{project.description}</p>

            <div className="project-block">
              <h4>My Contribution</h4>
              <ul>
                {project.contribution.map((item, i) => (
                  <li key={i}>✓ {item}</li>
                ))}
              </ul>
            </div>

            <div className="tech-stack">
              {project.tech.map((item, i) => (
                <span key={i}>{item}</span>
              ))}
            </div>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="github-link"
            >
              <FaGithub />
              GitHub Repository
              <FiArrowUpRight />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;