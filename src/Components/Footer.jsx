import React from "react";
import "../Styles/Footer.css";

const Footer = () => {
  return (
    <footer className="portfolio-footer">
      <div className="footer-container">
        <div className="footer-left">
          <h3>Sri Ram</h3>
          <p>Full Stack Developer & UI/UX Enthusiast</p>
        </div>

        <div className="footer-socials">
          <a
            href="tel:+916369064890"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="phone"
          >
            <i className="fab fa-phone"></i>
          </a>

          <a
            href="https://wa.me/916369064890"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
          >
            <i className="fab fa-whatsapp"></i>
          </a>
          <a
            href="https://linkedin.com/in/yourprofile"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <i className="fab fa-linkedin"></i>
          </a>
          <a
            href="mailto:sriram450764@gmail.com"
            aria-label="Email"
          >
            <i className="fas fa-envelope"></i>
          </a>

          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <i className="fab fa-github"></i>
          </a>


        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Sri Ram. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
