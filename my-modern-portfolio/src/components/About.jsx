import React from 'react';
import { FaUniversity, FaGraduationCap, FaSchool } from 'react-icons/fa';
import './About.css';

function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <h2 className="section-title">
          About <span className="gradient-text">Me</span>
        </h2>
        
        <div className="about-content">
          <div className="about-text">
            <p className="about-description">
              I am a passionate fullstack developer and UI/UX designer with expertise in building modern web and mobile applications. 
              Currently pursuing my undergraduate degree at the University of Westminster, I combine technical skills with creative design 
              to deliver exceptional user experiences.
            </p>
            <p className="about-description">
              My journey in technology started during my school years, and I've been continuously learning and growing in the field. 
              I specialize in React, Node.js, Flutter, and various modern technologies, always striving to write clean, efficient code 
              and create intuitive user interfaces.
            </p>
          </div>

          <div className="qualifications">
            <h3 className="qualifications-title">Qualifications</h3>
            
            <div className="qualification-item">
              <div className="qualification-icon">
                <FaUniversity />
              </div>
              <div className="qualification-content">
                <h4 className="qualification-title">Undergraduate Student</h4>
                <p className="qualification-institution">University of Westminster</p>
                <p className="qualification-period">Present</p>
              </div>
            </div>

            <div className="qualification-item">
              <div className="qualification-icon">
                <FaGraduationCap />
              </div>
              <div className="qualification-content">
                <h4 className="qualification-title">Advanced Level</h4>
                <p className="qualification-institution">Maliyadeva Model School Kurunegala</p>
                <p className="qualification-period">Completed</p>
              </div>
            </div>

            <div className="qualification-item">
              <div className="qualification-icon">
                <FaSchool />
              </div>
              <div className="qualification-content">
                <h4 className="qualification-title">Ordinary Level</h4>
                <p className="qualification-institution">Maliyadeva Model School Kurunegala</p>
                <p className="qualification-period">Completed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

