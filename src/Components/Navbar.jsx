import React, { useState } from "react";
import "../Styles/Navbar.css";
import { Link } from "react-scroll";
import logo from "./images/logo.png";


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="logo"><img src={logo}style={{height:150}} alt="logo" /></div>
        <ul className={`nav-links ${isOpen ? "open" : ""}`}>
          <li><Link to="home" smooth={true} duration={500} offset={-70} onClick={closeMenu}>Home</Link></li>
          <li><Link to="about" smooth={true} duration={500} offset={-70} onClick={closeMenu}>About</Link></li>
          <li><Link to="skills" smooth={true} duration={500} offset={-70} onClick={closeMenu}>Skills</Link></li>
          <li><Link to="projects" smooth={true} duration={500} offset={-70} onClick={closeMenu}>Projects</Link></li>
          <li><Link to="certifications" smooth={true} duration={500} offset={-70} onClick={closeMenu}>Certifications</Link></li>
          <li><Link to="contact" smooth={true} duration={500} offset={-70} onClick={closeMenu}>Contact</Link></li>
          
        </ul>
        <div className={`hamburger ${isOpen ? "open" : ""}`} onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
