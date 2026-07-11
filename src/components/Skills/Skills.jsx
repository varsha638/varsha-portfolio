import "./Skills.css";
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaNodeJs,
  FaGitAlt,
  FaDocker,
  FaPython,
  FaAward,
} from "react-icons/fa";
import {
  SiJavascript,
  SiAxios,
  SiMysql,
  SiExpress,
  SiJira,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

function Skills() {
  const skillGroups = [
    {
      title: "Frontend",
      skills: [
        { name: "React.js", icon: <FaReact /> },
        { name: "JavaScript", icon: <SiJavascript /> },
        { name: "HTML5", icon: <FaHtml5 /> },
        { name: "CSS3", icon: <FaCss3Alt /> },
        { name: "React Hooks", icon: <FaReact /> },
      ],
    },
    {
      title: "API & Integration",
      skills: [
        { name: "REST APIs", icon: <SiAxios /> },
        { name: "JSON", icon: <SiJavascript /> },
        { name: "Axios", icon: <SiAxios /> },
        { name: "Async/Await", icon: <SiJavascript /> },
      ],
    },
    {
      title: "Backend & Database",
      skills: [
        { name: "Node.js", icon: <FaNodeJs /> },
        { name: "Express.js", icon: <SiExpress /> },
        { name: "MySQL", icon: <SiMysql /> },
        { name: "Python", icon: <FaPython /> },
      ],
    },
    {
      title: "Developer Tools",
      skills: [
        { name: "Git", icon: <FaGitAlt /> },
        { name: "Jira", icon: <SiJira /> },
        { name: "VS Code", icon: <VscVscode /> },
        { name: "Docker", icon: <FaDocker /> },
        { name: "CI/CD", icon: <FaGitAlt /> },
      ],
    },
  ];

  const certifications = [
    "Microsoft Azure AI Engineer Associate",
    "AWS Certified AI Practitioner",
    "GitHub Copilot Certification",
    "IBM Python for Data Science",
  ];

  return (
    <section className="skills" id="skills">
      <p className="section-subtitle">Technical Skills</p>
      <h2>Skills & Technologies</h2>

      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <div className="skill-card" key={index}>
            <h3>{group.title}</h3>

            <div className="skill-list">
              {group.skills.map((skill, skillIndex) => (
                <span key={skillIndex}>
                  {skill.icon}
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="certifications">
        <h3>Professional Certifications</h3>

        <div className="certification-list">
          {certifications.map((cert, index) => (
            <div className="certification-card" key={index}>
              <FaAward />
              <span>{cert}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;