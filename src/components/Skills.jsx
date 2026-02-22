import React from 'react';
import './Skills.css';

const Skills = () => {
    const categories = [
        {
            title: "Frontend",
            skills: ["React", "JavaScript (ES6+)", "HTML5/CSS3", "Modern UI Design"]
        },
        {
            title: "Core CSE",
            skills: ["Data Structures", "Algorithms", "Operating Systems", "DBMS"]
        },
        {
            title: "Tools & Others",
            skills: ["Git", "VS Code", "Problem Solving", "Teamwork"]
        }
    ];

    return (
        <section id="skills" className="skills-section">
            <div className="container">
                <h2 className="section-title">My Expertise</h2>
                <div className="skills-grid">
                    {categories.map((cat, index) => (
                        <div key={index} className="skill-category glass fade-in">
                            <h3>{cat.title}</h3>
                            <div className="skill-list">
                                {cat.skills.map((skill, si) => (
                                    <span key={si} className="skill-tag">{skill}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
