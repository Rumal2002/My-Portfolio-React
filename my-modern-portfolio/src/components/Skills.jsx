// src/components/Skills.jsx
import React from 'react';
import { 
  FaJava, FaPython, FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, 
  FaBootstrap, FaPhp, FaWindows, FaLinux, FaGithub
} from 'react-icons/fa';
import { 
  SiTailwindcss, SiFlutter, SiDart, SiMongodb, SiMysql, 
  SiFirebase, SiAmazonwebservices, SiAdobephotoshop
} from 'react-icons/si';
import { 
    FiFigma 
} from 'react-icons/fi';
import './Skills.css'; // Marquee CSS eka 

function Skills() {
  const skills = [
    // --- Core Technologies List ---
    { name: 'React', icon: <FaReact />, color: '#61DAFB' },
    { name: 'Node.js', icon: <FaNodeJs />, color: '#339933' },
    { name: 'Tailwind CSS', icon: <SiTailwindcss />, color: '#06B6D4' },
    { name: 'Flutter', icon: <SiFlutter />, color: '#02569B' },
    { name: 'Java', icon: <FaJava />, color: '#ED8B00' },
    { name: 'Python', icon: <FaPython />, color: '#3776AB' },
    { name: 'MongoDB', icon: <SiMongodb />, color: '#47A248' },
    { name: 'MySQL', icon: <SiMysql />, color: '#4479A1' },
    { name: 'AWS', icon: <SiAmazonwebservices />, color: '#FF9900' },
    { name: 'Figma', icon: <FiFigma />, color: '#F24E1E' }, // UI/UX Design Tool
    { name: 'Photoshop', icon: <SiAdobephotoshop />, color: '#31A8FF' }, // UI/UX Design Tool
    { name: 'GitHub', icon: <FaGithub />, color: '#181717' }, // Version Control
    { name: 'Dart', icon: <SiDart />, color: '#0175C2' },
    { name: 'PHP', icon: <FaPhp />, color: '#777BB4' },
    { name: 'Windows', icon: <FaWindows />, color: '#0078D4' },
    { name: 'Linux', icon: <FaLinux />, color: '#FCC624' },
  ];

  const renderSkills = () => (
    <>
      {/* 1. Main set of skills */}
      {skills.map((skill, index) => (
        <div 
          key={`a-${index}`} // Unique key (a)
          className="skill-card-item"
          style={{ '--skill-color': skill.color }}
        >
          <div className="skill-icon" style={{ color: skill.color }}>
            {skill.icon}
          </div>
          <h3 className="skill-name">{skill.name}</h3>
        </div>
      ))}
      
      {/* 2. Duplicate set for seamless scrolling loop */}
      {skills.map((skill, index) => (
        <div 
          key={`b-${index}`} // Unique key (b)
          className="skill-card-item"
          style={{ '--skill-color': skill.color }}
        >
          <div className="skill-icon" style={{ color: skill.color }}>
            {skill.icon}
          </div>
          <h3 className="skill-name">{skill.name}</h3>
        </div>
      ))}
    </>
  );

  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">
        <h2 className="section-title">
          My <span className="gradient-text">Skills</span>
        </h2>
        
        {/* --- Marquee/Scrolling Track Wrapper --- */}
        <div className="skills-marquee-wrapper">
            <div className="skills-marquee-track track-right-to-left">
                {/* Render two sets of skills for continuous loop */}
                {renderSkills()}
            </div>
        </div>

        {/* --- Description --- */}
        <div className="skills-description">
          <p>
            "As a Full Stack Developer and UI/UX Designer, I possess a robust and versatile technical skillset. I am proficient in building end-to-end applications using leading frameworks like React and Node.js, mobile platforms like Flutter, and professional design tools like Figma. My focus is on creating high-quality, efficient, and intuitive digital experiences."
          </p>
        </div>
      </div>
    </section>
  );
}

export default Skills;