import React, { useState, useEffect } from 'react';
import { FaGithub, FaLinkedin, FaInstagram, FaBehance, FaFacebook } from 'react-icons/fa';
import { FiChevronDown } from 'react-icons/fi';
import profileImage from '../assets/myImage.jpg';
import './Home.css';

function Home() {
  const titles = ['Full Stack Developer', 'UI/UX Designer'];
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentTitle = titles[currentTitleIndex];
    let timeout;
    
    if (!isDeleting && currentText.length < currentTitle.length) {
      // Typing
      timeout = setTimeout(() => {
        setCurrentText(currentTitle.substring(0, currentText.length + 1));
      }, 150);
    } else if (!isDeleting && currentText.length === currentTitle.length) {
      // Finished typing, wait then start deleting
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 2500);
    } else if (isDeleting && currentText.length > 0) {
      // Deleting
      timeout = setTimeout(() => {
        setCurrentText(currentTitle.substring(0, currentText.length - 1));
      }, 75);
    } else if (isDeleting && currentText.length === 0) {
      // Finished deleting, move to next title
      setIsDeleting(false);
      setCurrentTitleIndex((prevIndex) => (prevIndex + 1) % titles.length);
    }

    return () => {
      if (timeout) clearTimeout(timeout);
    };
  }, [currentText, isDeleting, currentTitleIndex, titles]);

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="home-section">
      <div className="home-container">
        <div className="home-content">
          <div className="home-text">
            <p className="greeting">Hi, I'm</p>
            <h1 className="name">Rumal Medagedara</h1>
            <h2 className="title">
              <span className="gradient-title">
                {currentText}
                <span className="typewriter-cursor">|</span>
              </span>
            </h2>
            <p className="subtitle">Building modern web & mobile applications with passion and precision</p>

            <div className="social-icons">
              <a href="https://www.instagram.com/r_ranajitha" className="social-icon" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="http://www.linkedin.com/in/rumal-medagedara" className="social-icon" aria-label="LinkedIn">
                <FaLinkedin />
              </a>
              <a href="https://www.facebook.com/share/17jWjEiRZi/?mibextid=wwXIfr" className="social-icon" aria-label="facebook">
                <FaFacebook />
              </a>
              <a href="https://github.com/Rumal2002" className="social-icon" aria-label="GitHub">
                <FaGithub />
              </a>
            </div>

            <div className="cta-buttons">
              <button className="hire-me-btn" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>Hire Me</button>
              <a href="#projects" className="download-cv-btn" onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}>
                <span>View Projects</span>
              </a>
            </div>

            <div className="stats-container">
              <div className="stat-item">
                <h3 className="stat-number">6+</h3>
                <p className="stat-label">Projects</p>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <h3 className="stat-number">15+</h3>
                <p className="stat-label">Technologies</p>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <h3 className="stat-number">100%</h3>
                <p className="stat-label">Dedicated</p>
              </div>
            </div>
          </div>

          <div className="home-image">
            <div className="profile-image-container">
              <img src={profileImage} alt="Rumal Medagedara" className="profile-img" />
            </div>
          </div>
        </div>

        <button className="scroll-indicator" onClick={scrollToAbout}>
          <FiChevronDown className="scroll-icon" />
        </button>
      </div>
    </section>
  );
}

export default Home;