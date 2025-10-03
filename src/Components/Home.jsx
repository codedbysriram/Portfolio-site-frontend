import React from "react";
import { Typewriter } from 'react-simple-typewriter';
import "../Styles/Home.css";
import logo from "./images/me1bg.png";

const Home = () => {
  return (
    <section id="home" className="home">
      <div className="home-content">
        <div className="home-text">
          <div className="name"><p id="Hello" style={{ fontSize: "40px", fontWeight: 'bold' }}><span style={{ color: 'cyan', fontSize: "50px", fontWeight: 'bold' }}>Hello!</span>, It's Me</p><p style={{ fontSize: "50px", fontWeight: 'bold', fontFamily: '' }}>Sriram</p></div>
          <h2>
            And I'm a{" "}
            <span className="typing-span">
              <Typewriter
                words={['Frontend Developer', 'React Enthusiast', 'UI/UX Designer']}
                loop={true}
                cursor
                cursorStyle="|"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1500}
              />
            </span>
          </h2>
          <p className="tagline">
            I build interactive, fast, and responsive websites that bring ideas to life.
          </p>
          <div className="home-buttons">
            <a href="#projects" className="btn">View Projects</a>
            <a href="/resume.pdf" className="btn btn-outline" download>Download Resume</a>
          </div>
        </div>
        <div className="home-image-wrapper">
          <div class="circle"></div>
          <img src={logo} alt="Sri Ram" className="home-image" />
        </div>
      </div>
    </section>
  );
};

export default Home;
