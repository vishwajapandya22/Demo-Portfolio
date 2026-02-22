import React from 'react';
import './Projects.css';

const Projects = () => {
    const projects = [
        {
            title: "Task Management App",
            description: "A full-stack application built with React and Node.js for managing daily tasks efficiently.",
            tags: ["React", "Express", "MongoDB", "Tailwind"],
            link: "#"
        },
        {
            title: "Portfolio Website",
            description: "A premium, responsive portfolio website featuring modern glassmorphism design.",
            tags: ["React", "Vite", "Vanilla CSS"],
            link: "#"
        },
        {
            title: "Campus Connect",
            description: "A web platform for students to share resources and stay updated with campus events.",
            tags: ["React", "Firebase", "MUI"],
            link: "#"
        }
    ];

    return (
        <section id="projects" className="projects-section">
            <div className="container">
                <h2 className="section-title">Latest Works</h2>
                <div className="projects-grid">
                    {projects.map((proj, index) => (
                        <div key={index} className="project-card glass fade-in">
                            <div className="project-info">
                                <h3>{proj.title}</h3>
                                <p>{proj.description}</p>
                                <div className="project-tags">
                                    {proj.tags.map((tag, ti) => (
                                        <span key={ti} className="tag">{tag}</span>
                                    ))}
                                </div>
                                <a href={proj.link} className="project-link">Learn More <span>→</span></a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
