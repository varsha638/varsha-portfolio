import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-tag">
          Software Engineer | React.js | Full Stack Developer 
        </p>

        <h1>
          Hi, I'm <span>Angelin Varsha Roy</span>
        </h1>

        <p className="hero-description">
          Software Engineer with 2+ years of experience building enterprise web applications for Roche Diagnostics. 
          Experienced in JavaScript (ES6+), React.js, Node.js, Express.js, HTML5, CSS3, REST API integration, and MySQL. 
          Passionate about building responsive, scalable, and high-performance web applications.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn primary-btn">
            View Projects
          </a>

          <a
            href="/Angelin_Varsha_Roy_Software_Engineer_Resume.pdf"
            download
            className="btn secondary-btn"
          >
            Download Resume
          </a>
        </div>

        <div className="social-links">
          {/* GitHub */}
          <a
            href="https://github.com/varsha638"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/angelin-varsha-roy-r-662394218/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>

          {/* Email */}
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=royvarsha60@gmail.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Email"
          >
            <FaEnvelope />
          </a>
        </div>
      </div>

      <div className="hero-card snapshot-card">
        <h3>Professional Snapshot</h3>

        <div className="snapshot-list">
          <div>
            <span>Experience</span>
            <strong>2+ Years</strong>
          </div>

          <div>
            <span>Company</span>
            <strong>Tech Mahindra</strong>
          </div>

          

          <div>
            <span>Core Stack</span>
            <strong>React.js • Node.js</strong>
          </div>

          <div>
            <span>Location</span>
            <strong>Chennai, India</strong>
          </div>
        

         <div>
            <span>Availability</span>
            <strong>Immediate Joiner</strong>
          </div>
          </div>
        <p className="availability">
          <span></span>
          Available for Software Engineer roles
        </p>
      </div>

      <a href="#about" className="scroll-down">
        Scroll to explore ↓
      </a>
    </section>
  );
}

export default Hero;