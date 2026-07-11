import "./Footer.css";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-logo">
        A<span>V</span>R.
      </div>

      <p>
        Designed and developed by <strong>Angelin Varsha Roy</strong>
      </p>

      <div className="footer-links">
        <a href="https://github.com/varsha638" target="_blank" rel="noreferrer">
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/angelin-varsha-roy-r-662394218/"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedin />
        </a>

        <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=royvarsha60@gmail.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Email"
          >
          <FaEnvelope />
        </a>
      </div>

      <span className="footer-copy">
        © 2026 All rights reserved.
      </span>
    </footer>
  );
}

export default Footer;