import React from 'react';
import './Contact.css';

const Contact = () => {
    return (
        <section id="contact" className="contact-section">
            <div className="container">
                <h2 className="section-title">Get In Touch</h2>
                <div className="contact-content glass fade-in">
                    <div className="contact-info">
                        <h3>Let's work together</h3>
                        <p>
                            I'm currently looking for new opportunities and collaborations. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                        </p>
                        <div className="contact-links">
                            <a href="mailto:vishwaja@example.com" className="contact-item">
                                <span className="icon">✉</span>
                                vishwaja.pandya@nirmauni.ac.in
                            </a>
                            <div className="contact-item">
                                <span className="icon">📍</span>
                                Ahmedabad, Gujarat
                            </div>
                        </div>
                    </div>
                    <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                        <input type="text" placeholder="Your Name" required />
                        <input type="email" placeholder="Your Email" required />
                        <textarea placeholder="Your Message" rows="5" required></textarea>
                        <button type="submit" className="btn btn-primary">Send Message</button>
                    </form>
                </div>
            </div>
            <footer className="footer">
                <p>&copy; {new Date().getFullYear()} Vishwaja Pandya. Built with React & Vite.</p>
            </footer>
        </section>
    );
};

export default Contact;
