import React from 'react';
import './About.css';

const About = () => {
    return (
        <section id="about" className="about-section">
            <div className="container">
                <h2 className="section-title">About Me</h2>
                <div className="about-grid">
                    <div className="about-card glass fade-in">
                        <h3>Education</h3>
                        <div className="edu-item">
                            <span className="year">2021 - Present</span>
                            <h4>B.Tech in Computer Science & Engineering</h4>
                            <p>Nirma University, Ahmedabad</p>
                        </div>
                    </div>
                    <div className="about-text fade-in">
                        <p>
                            I am a dedicated Computer Science student with a strong foundation in software development and problem-solving. My journey at Nirma University has equipped me with a deep understanding of core CSE principles.
                        </p>
                        <p>
                            I thrive in dynamic environments and am always eager to learn new technologies. My goal is to build impactful software solutions that make a difference.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
