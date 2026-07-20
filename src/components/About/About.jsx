import "./About.css";
import profileImage from "../../assets/images/profile.jpg.jpeg";
import { FaGraduationCap } from "react-icons/fa";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-image">
        <img src={profileImage} alt="Angelin Varsha Roy" />
      </div>

      <div className="about-content">
        <p className="section-subtitle">About Me</p>

        <h2>Building scalable web applications with React.js and modern JavaScript.</h2>

        <p>
          I'm a <strong>Software Engineer</strong> with <strong>2+ years of experience</strong> at
          Tech Mahindra, contributing to enterprise healthcare applications for
          Roche Diagnostics. My expertise includes React.js, JavaScript (ES6+),
          Node.js, Express.js, HTML5, CSS3, REST API integration, and MySQL.
        </p>

        <p>
          I enjoy building responsive and reusable user interfaces, integrating
          APIs, solving real-world problems, and writing clean, maintainable
          code. I am passionate about developing scalable, high-performance web
          applications while continuously expanding my full-stack development
          expertise.
        </p>

        <div className="education">
          <h3>Education</h3>

          <div className="education-card">
            <FaGraduationCap />

            <div>
              <h4>B.Tech – Information Technology</h4>
              <p>St. Joseph's College of Engineering, Chennai</p>
              <span>CGPA: 8.58 (2019 – 2023)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;