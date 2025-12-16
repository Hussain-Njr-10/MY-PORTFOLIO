import { useState } from 'react';
import './Projects.css';

function Projects() {
  const [projects] = useState([
    { id: 1, title: "Portfolio Website", desc: "React se bana personal portfolio.", link: "https://your-portfolio-link.com" },
    { id: 2, title: "Weather App", desc: "Weather API use karke real-time data.", link: "https://your-weather-app-link.com" },
  ]);

  return (
    <>
      <div id="body">
        <div id="myhead">
          <h1>WELCOME TO MY PROJECTS PAGE !</h1>
        </div>

        <div id="projects-wrapper">
          <h2>My Projects</h2>
          <div className="projects-grid">
            {projects.map(p => (
              <div className="project-card" key={p.id}>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <a href={p.link} target="_blank" rel="noreferrer">
                  View Project
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Projects;
