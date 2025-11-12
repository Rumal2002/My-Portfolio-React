// src/components/Projects.jsx
import React from 'react';
import { FaReact, FaMobileAlt, FaHome, FaLaptopCode, FaJava } from 'react-icons/fa';
import { SiFlutter, SiNestjs, SiFirebase, SiTailwindcss, SiNodedotjs, SiAmazonwebservices } from 'react-icons/si';
import { FiGithub } from 'react-icons/fi'; // Only Github icon is needed now
import './Projects.css';

function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Learning Management System for Institute',
      description: 'A comprehensive Learning Management System designed for educational institutes. This platform provides an intuitive interface for managing courses, students, and educational resources, making online learning more accessible and organized.',
      // --- UPDATED TECH STACK ---
      technologies: ['React JS', 'Tailwind CSS', 'Node JS', 'AWS Services'],
      icons: [<FaReact />, <SiTailwindcss />, <SiNodedotjs />, <SiAmazonwebservices />],
      category: 'Full Stack Web Application',
      period: 'Latest Project-2025',
      icon: <FaLaptopCode />,
      color: '#61DAFB'
    },
    {
      id: 2,
      title: 'Construction Management Mobile Application',
      subtitle: 'Mr. Bass (Group Project)',
      description: 'A mobile application designed for constructors to efficiently manage their projects, tasks, and resources. It streamlines workflow, enhances productivity, and simplifies project tracking, making construction management more organized and effective.',
      technologies: ['Flutter', 'Nest JS', 'Firebase'],
      icons: [<SiFlutter />, <SiNestjs />, <SiFirebase />],
      category: 'Mobile Application',
      period: '2024 Sep – 2025 April',
      icon: <FaMobileAlt />,
      color: '#02569B'
    },
    // --- NEW PROJECT 1: Real Time Ticketing System ---
    {
      id: 5,
      title: 'Real Time Ticketing System',
      description: 'A real-time ticketing simulator with a Java CLI for core operations and a full React/Node system for user interactions. It ensures fast and efficient ticket processing, simulating real-world scenarios with real-time updates.',
      technologies: ['React JS', 'Node JS', 'Java', 'WebSockets'],
      icons: [<FaReact />, <SiNodedotjs />, <FaJava />],
      category: 'Full Stack System',
      period: '2024',
      icon: <FaLaptopCode />,
      color: '#F7DF1E' // Yellow/JS color for visibility
    },
    // --- NEW PROJECT 2: Plane Management System ---
    {
      id: 6,
      title: 'Plane Management System (CLI)',
      description: 'A command-line application for managing airplane seat bookings. Features include booking and removing seats, viewing the seat plan, and checking available seats efficiently, demonstrating strong core Java programming skills.',
      technologies: ['Java'],
      icons: [<FaJava />],
      category: 'Command Line Application',
      period: '2023',
      icon: <FaJava />,
      color: '#ED8B00' // Java color
    },
    {
      id: 3,
      title: 'Real Estate Sell and Rent Website',
      description: 'A responsive frontend website for finding rental and purchasable real estate properties. It provides an intuitive user interface to browse, search, and explore real estate listings, making property hunting easier and more accessible.',
      technologies: ['React JS', 'Custom CSS'],
      icons: [<FaReact />],
      category: 'Frontend Web Application',
      period: '2024',
      icon: <FaHome />,
      color: '#E34F26'
    },
    {
      id: 4,
      title: 'Portfolio Website',
      description: 'A modern portfolio website showcasing my projects, skills, and experience. Built with React JS, it features a responsive design and smooth animations to create an engaging user experience.',
      technologies: ['React JS', 'Custom CSS', 'Vite'],
      icons: [<FaReact />],
      category: 'Web Portfolio',
      icon: <FaLaptopCode />,
      color: '#61DAFB'
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <h2 className="section-title">
          My <span className="gradient-text">Projects</span>
        </h2>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div 
              key={project.id} 
              className="project-card"
              style={{ '--project-color': project.color }}
            >
              <div className="project-header">
                <div className="project-icon" style={{ color: project.color }}>
                  {project.icon}
                </div>
                <div className="project-category">{project.category}</div>
              </div>
              
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                {project.subtitle && (
                  <p className="project-subtitle">{project.subtitle}</p>
                )}
                {project.period && (
                  <p className="project-period">{project.period}</p>
                )}
                <p className="project-description">{project.description}</p>
              </div>

              <div className="project-technologies">
                <div className="tech-icons">
                  {project.icons.map((icon, idx) => (
                    // Display tech icons in project color
                    <span key={idx} className="tech-icon" style={{ color: project.color }}>
                      {icon}
                    </span>
                  ))}
                </div>
                <div className="tech-names">
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className="tech-name">{tech}</span>
                  ))}
                </div>
              </div>

              {/* --- FOOTER: ONLY GITHUB/VIEW CODE BUTTON --- */}
              <div className="project-footer">
                {/* <button> eka ainkaala, <a href> tag eka use karanawa. 
                  target="_blank" dammaama, eka aluth tab ekaka open wenawa.
                */}
                <a 
                    href="https://github.com/Rumal2002" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="project-btn code-btn"
                >
                  <FiGithub /> View Code
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;