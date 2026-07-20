import "./Projects.css";
import { FaGithub, FaLock } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";

const projects = [
  {
    title: "Smart HR Dashboard",
    type: "Full Stack HR Management System",
    description:
      "A role-based HR dashboard for managing employees, attendance, tasks, leave requests, reports, and analytics from one centralized application.",
    contribution: [
      "Dashboard UI",
      "Employee CRUD",
      "JWT Authentication",
      "Role-Based Access",
      "Leave & Attendance Flow",
      "REST API Integration",
    ],
    tech: ["React", "Node.js", "Express", "MySQL"],
    github: "https://github.com/varsha638/smart-hr-dashboard",
    internal: false,
  },
  {
    title: "Medical Dashboard System",
    type: "Full Stack Healthcare Management System",
    description:
      "A doctor dashboard built for patient management, doctor assignment, role-based access, medical media upload, and backend processing.",
    contribution: [
      "Patient Management",
      "Doctor Assignment",
      "Role-Based Access",
      "Medical Media Upload",
      "REST API Integration",
      "Docker Setup",
    ],
    tech: ["React", "Node.js", "PostgreSQL", "Prisma"],
    github: "https://github.com/varsha638/medical-dashboard-system",
    internal: false,
  },
  {
    title: "Carpooling Web Application",
    type: "Tech Mahindra Internal Hackathon",
    description:
      "A responsive carpooling application that allows users to search, book, and manage rides through a clean and user-friendly interface.",
    contribution: [
      "Responsive Mobile-First UI",
      "Ride Booking Workflow",
      "User Authentication",
      "REST API Integration",
      "Trip History",
      "Dynamic Form Validation",
    ],
    tech: [
      "React.js",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Spring Boot",
      "MySQL",
    ],
    github: "",
    internal: true,
  },
  {
    title: "Calories Burnt Prediction",
    type: "Machine Learning Web Application",
    description:
      "A machine learning application that predicts calories burnt using user health metrics through a FastAPI backend and Streamlit dashboard.",
    contribution: [
      "Prediction Interface",
      "Machine Learning Model",
      "FastAPI Backend",
      "Streamlit Dashboard",
      "Data Processing",
      "Model Integration",
    ],
    tech: ["Python", "FastAPI", "Streamlit", "Scikit-learn"],
    github: "https://github.com/varsha638/calories-burnt-prediction",
    internal: false,
  },
];

function Projects() {
  return (
    <section className="projects" id="projects">
      <p className="section-subtitle">Projects</p>
      <h2>Featured Projects</h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <article className="project-card" key={project.title}>
            <div className="project-top">
              <span className="project-index">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="project-type">{project.type}</span>
            </div>

            <h3>{project.title}</h3>

            <p className="project-description">{project.description}</p>

            <div className="project-block">
              <h4>My Contribution</h4>

              <ul>
                {project.contribution.map((item) => (
                  <li key={item}>✓ {item}</li>
                ))}
              </ul>
            </div>

            <div className="tech-stack">
              {project.tech.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <div className="project-footer">
              {project.internal ? (
                <div className="internal-project">
                  <FaLock />
                  <span>Internal Project · Source code not publicly available</span>
                </div>
              ) : (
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
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;