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

        <h2>Building responsive web applications with React and JavaScript.</h2>

        <p>
          I'm a Frontend Developer with <strong>2.3 years of experience</strong>{" "}
          building responsive web applications using React.js, JavaScript,
          HTML5, and CSS3.
        </p>

        <p>
          I enjoy creating intuitive user interfaces, solving real-world
          problems through code, and writing clean, reusable, and maintainable
          frontend code.
        </p>

        <div className="education">
          <h3>Education</h3>

          <div className="education-card">
            <FaGraduationCap />

            <div>
              <h4>B.Tech Information Technology</h4>
              <p>St. Joseph's College of Engineering, Chennai</p>
              <span>CGPA : 8.58</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;