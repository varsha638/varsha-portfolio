import "./Experience.css";
import {
  FaBriefcase,
  FaGraduationCap,
  FaMapMarkerAlt,
  FaBuilding,
  FaGlobe,
  FaCheck,
} from "react-icons/fa";

const previousExperience = [
  {
    company: "Crio.Do",
    role: "Business Development Associate",
    date: "Jul 2023 – Oct 2023",
    icon: <FaBriefcase />,
    location: "Chennai",
    mode: "On-site",
    modeIcon: <FaBuilding />,
    highlights: [
      "Customer Relationship Management",
      "Marketing Strategy",
      "Client Communication",
    ],
  },
  {
    company: "Entri",
    role: "Academic Counselor",
    date: "Jan 2024 – Mar 2024",
    icon: <FaGraduationCap />,
    location: "Nagercoil",
    mode: "Remote",
    modeIcon: <FaGlobe />,
    highlights: [
      "Student Counseling",
      "Lead Management",
      "Remote Client Support",
    ],
  },
];

function Experience() {
  return (
    <section className="experience" id="experience">
      <p className="section-subtitle">Experience</p>
      <h2>Professional Experience</h2>

      <div className="company-card">
        <div className="company-header">
          <div>
            <h3>Tech Mahindra</h3>
            <p>Healthcare Client · Roche Diagnostics</p>
            <span>Mar 2024 – Jun 2026 · Chennai, India</span>
          </div>

          <div className="experience-badge">2.3 Years</div>
        </div>

        <div className="promotion">
          <div className="role">
            <h4>Associate Software Engineer</h4>
            <span>Mar 2024 – Jun 2025</span>
          </div>

          <div className="promotion-arrow">→</div>

          <div className="role">
            <h4>Software Engineer</h4>
            <span>Jun 2025 – Jun 2026</span>
          </div>
        </div>

        <div className="contribution">
          <h4>Key Contributions</h4>

          <ul>
            <li>
              Developed responsive and reusable UI components using React.js, JavaScript, HTML5, and CSS3 for enterprise diagnostic workflow applications.
            </li>
            <li>
              Built reusable React.js components, improving maintainability and reducing code duplication.
            </li>
            <li>
             Integrated REST APIs to display dynamic application data and improve responsiveness.
            </li>
            <li>
              Resolved UI and API issues through debugging, root cause analysis, and collaboration with Agile teams using Git.
            </li>
            <li>
              Used Git and Jira for version control and sprint management.
            </li>
          </ul>
        </div>

        <div className="tech-stack">
          <span>React.js</span>
          <span>JavaScript</span>
          <span>Node.js</span>
          <span>REST APIs</span>
          <span>Git</span>
          <span>Jira</span>
        </div>
      </div>

      <div className="previous-exp">
        <div className="previous-heading">
          <p className="section-subtitle">Earlier Roles</p>
          <h3>Previous Experience</h3>
          <p>
            Roles that strengthened my communication, client interaction, and
            problem-solving skills.
          </p>
        </div>

        <div className="previous-grid">
          {previousExperience.map((item) => (
            <article className="previous-card" key={item.company}>
              <div className="previous-card-top">
                <div className="previous-icon">{item.icon}</div>

                <div>
                  <h4>{item.company}</h4>
                  <p className="designation">{item.role}</p>
                </div>
              </div>

              <span className="previous-date">{item.date}</span>

              <ul className="previous-highlights">
                {item.highlights.map((highlight) => (
                  <li key={highlight}>
                    <FaCheck />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="previous-meta">
                <span>
                  <FaMapMarkerAlt />
                  {item.location}
                </span>

                <span>
                  {item.modeIcon}
                  {item.mode}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;