import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section id="hero" className="hero-section">
            <div className="container hero-container fade-in">
                <div className="hero-content">
                    <span className="welcome-tag">Welcome to my universe</span>
                    <h1>Vishwaja Pandya</h1>
                    <h2>B.Tech CSE Student @ Nirma University</h2>
                    <p>
                        Passionate about building scalable web applications and exploring the intersection of AI and Software Engineering.
                    </p>
                    <div className="hero-btns">
                        <a href="#projects" className="btn btn-primary">View Projects</a>
                        <a href="#contact" className="btn glass-btn">Connect With Me</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
