import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-tag">
          Software Developer | Frontend Developer | React.js
        </p>

        <h1>
          Hi, I'm <span>Angelin Varsha Roy</span>
        </h1>

        <p className="hero-description">
          Software Developer with <strong>2.3 years of experience</strong> building
          responsive, user-friendly web applications using React.js,
          JavaScript, HTML5, CSS3, REST APIs, and modern frontend
          technologies.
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
            <strong>2.3 Years</strong>
          </div>

          <div>
            <span>Company</span>
            <strong>Tech Mahindra</strong>
          </div>

          <div>
            <span>Client</span>
            <strong>Roche Diagnostics</strong>
          </div>

          <div>
            <span>Stack</span>
            <strong>React.js • JavaScript</strong>
          </div>

          <div>
            <span>Location</span>
            <strong>Chennai, India</strong>
          </div>
        </div>

        <p className="availability">
          <span></span>
          Available for Software Developer roles
        </p>
      </div>

      <a href="#about" className="scroll-down">
        Scroll to explore ↓
      </a>
    </section>
  );
}

export default Hero;