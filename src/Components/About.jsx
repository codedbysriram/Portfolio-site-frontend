import React from "react";
import "../Styles/About.css";

const About = () => {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="about-text">
          <h2>About Me</h2>
          <p>
            Hi! I'm <strong>Sri Ram</strong>, a passionate <strong>FullStack Developer</strong> and Computer Technology student based in Coimbatore, India.
          </p>
          <p>
            I specialize in building modern, fast, and responsive web applications using <strong>React.js</strong>. I'm continuously exploring new tools, frameworks, and UI/UX best practices to improve my craft.
          </p>
          <p>
            I love turning creative ideas into functional, user-friendly web interfaces. Whether it’s a portfolio site or a full-stack app, I enjoy solving problems and writing clean, maintainable code.
          </p>
          <p>
            I'm currently open to internship opportunities in web development where I can contribute, grow, and learn from real-world experiences.
          </p>
        </div>

        <div className="skills-card">
          <h3>My Tech Stack</h3>
          <ul>
            <li><span>🛠</span> React.js & JavaScript</li>
            <li><span>🎨</span> HTML5 / CSS3 / Responsive UI</li>
            <li><span>⚙️</span> Node.js & Express.js</li>
            <li><span>🗄️</span> MySQL / Firebase</li>
            <li><span>🔧</span> Git & GitHub</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
