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
  SiMongodb,
  SiPostman,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";

function Skills() {
  const skillGroups = [
  {
    title: "Frontend",
    skills: [
      { name: "React.js", icon: <FaReact /> },
      { name: "JavaScript (ES6+)", icon: <SiJavascript /> },
      { name: "HTML5", icon: <FaHtml5 /> },
      { name: "CSS3", icon: <FaCss3Alt /> },
      { name: "React Hooks", icon: <FaReact /> },
      { name: "Responsive Design", icon: <FaHtml5 /> },
      { name: "Cross Browser Compatibility", icon: <FaCss3Alt /> },
    ],
  },

  {
    title: "Backend & Database",
    skills: [
      { name: "Node.js", icon: <FaNodeJs /> },
      { name: "Express.js", icon: <SiExpress /> },
      { name: "MySQL", icon: <SiMysql /> },
      { name: "MongoDB", icon: <SiMongodb /> },
    ],
  },

  {
    title: "Web & API",
    skills: [
      { name: "REST APIs", icon: <SiAxios /> },
      { name: "JSON", icon: <SiJavascript /> },
      { name: "Axios", icon: <SiAxios /> },
      { name: "Fetch API", icon: <SiJavascript /> },
      { name: "Async / Await", icon: <SiJavascript /> },
      { name: "API Integration", icon: <SiAxios /> },
    ],
  },

  {
    title: "Tools",
    skills: [
      { name: "Git", icon: <FaGitAlt /> },
      { name: "GitHub", icon: <FaGitAlt /> },
      { name: "Jira", icon: <SiJira /> },
      { name: "VS Code", icon: <VscVscode /> },
      { name: "Postman", icon: <SiPostman /> },
      { name: "Docker (Basic)", icon: <FaDocker /> },
    ],
  },

  {
    title: "Testing",
    skills: [
      { name: "API Testing", icon: <SiPostman /> },
      { name: "UI Testing", icon: <FaReact /> },
      { name: "Cross Browser Testing", icon: <FaCss3Alt /> },
      { name: "Manual Testing", icon: <FaGitAlt /> },
    ],
  },

  {
    title: "Programming",
    skills: [
      { name: "Python (Basic)", icon: <FaPython /> },
      { name: "Problem Solving", icon: <SiJavascript /> },
      { name: "Debugging", icon: <FaGitAlt /> },
    ],
  },
];
  const certifications = [
    "Microsoft Azure AI Engineer Associate",
    "AWS Certified AI Practitioner",
    "Microsoft GitHub Copilot Certification",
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