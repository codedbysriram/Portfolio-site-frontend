import React from "react";
import "../Styles/Projects.css";

const projectList = [
  {
    title: "Crust & Crymb Bakery",
    description: "A full-featured React website for a bakery with product listings, filters, and a contact form.",
    tech: ["React", "CSS", "Node.js"],
    live: "https://your-live-link.com",
    code: "https://github.com/yourusername/crust-crymb"
  },
  {
    title: "Portfolio Website",
    description: "My personal portfolio showcasing skills, projects, and contact info using React.",
    tech: ["React", "CSS"],
    live: "#home",
    code: "https://github.com/yourusername/portfolio"
  },
  {
    title: "Weather App",
    description: "A simple React app using OpenWeather API to display real-time weather info by location.",
    tech: ["React", "API", "CSS"],
    live: "https://weather-demo.com",
    code: "https://github.com/yourusername/weather-app"
  },
];

const Projects = () => {
  return (
    <section id="projects" className="projects">
      <div className="projects-container">
        <h2>Projects</h2>
        <div className="project-grid">
          {projectList.map((project, index) => (
            <div className="project-card" key={index}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p className="tech-stack">
                <strong>Tech:</strong> {project.tech.join(", ")}
              </p>
              <div className="project-links">
                <a href={project.live} target="_blank" rel="noopener noreferrer"id="demobutton">Live Demo</a>
                <a href={project.code} target="_blank" rel="noopener noreferrer"id="gitbutton">GitHub</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
