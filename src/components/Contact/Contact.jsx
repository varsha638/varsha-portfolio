import "./Contact.css";
import {
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaPhoneAlt,
  FaDownload,
} from "react-icons/fa";

function Contact() {
  return (
    <section className="contact section" id="contact">
      <p className="section-subtitle">Contact</p>

      <h2>Let's Connect</h2>

      <p className="contact-text">
        I'm currently open to <strong>Software Developer</strong> and{" "}
        <strong>Frontend Developer</strong> opportunities. If you have a role,
        project, or collaboration in mind, I'd love to hear from you.
      </p>

      <div className="contact-grid">

        {/* Email */}
        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=royvarsha60@gmail.com"
          target="_blank"
          rel="noreferrer"
          className="contact-card"
        >
          <FaEnvelope className="contact-icon" />

          <div>
            <h3>Email</h3>
            <p>royvarsha60@gmail.com</p>
          </div>
        </a>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/angelin-varsha-roy-r-662394218/"
          target="_blank"
          rel="noreferrer"
          className="contact-card"
        >
          <FaLinkedin className="contact-icon" />

          <div>
            <h3>LinkedIn</h3>
            <p>Connect with me</p>
          </div>
        </a>

        {/* GitHub */}
        <a
          href="https://github.com/varsha638"
          target="_blank"
          rel="noreferrer"
          className="contact-card"
        >
          <FaGithub className="contact-icon" />

          <div>
            <h3>GitHub</h3>
            <p>View my repositories</p>
          </div>
        </a>

        {/* Phone */}
        <a
          href="tel:+919047298468"
          className="contact-card"
        >
          <FaPhoneAlt className="contact-icon" />

          <div>
            <h3>Phone</h3>
            <p>+91 90472 98468</p>
          </div>
        </a>

      </div>

      {/* Resume */}
      <a
        href="/Angelin_Varsha_Roy_Software_Engineer_Resume.pdf"
        download
        className="resume-btn"
      >
        <FaDownload />
        <span>Download Resume</span>
      </a>
    </section>
  );
}

export default Contact;