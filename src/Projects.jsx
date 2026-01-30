import { useState } from 'react';
import './Projects.css';

function Projects() {
  const [projects] = useState([
    { id: 1, title: "Portfolio Website", desc: "My personal portfolio.", link: "https://your-portfolio-link.com" },
    { id: 2, title: "Weather App", desc: "Using Weather API fetching real-time data.", link: "https://tourmaline-salamander-b93fba.netlify.app" },
    { id: 3, title: "Swiggy Clone", desc: "Swiggy Clone using my skills.", link: "https://graceful-scone-8e75fe.netlify.app/" },
    { id: 4, title: "Calculator Website", desc: "My Calcultor Using JS.", link: "https://beautiful-tanuki-6d04c6.netlify.app/" },
    { id: 5, title: "Intro Card.", desc: "An Introducction Card With Media Links.", link: "https://joyful-capybara-c3398f.netlify.app/" },
    { id: 6, title: "Chai And Culture", desc: "This landing page is my assignment for a start-up brand.", link: "https://chaiculture.netlify.app/" },
    { id: 7, title: "Therapist Personal Webpage", desc: "This page is my assignment for an agency.", link: "https://drmayareynoldspsyd.netlify.app/" }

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
