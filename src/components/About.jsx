import React from 'react';

const About = () => {
  // Organizing the original resume tech stack details into the micro-benefits layout structure
  const skillsData = [
    {
      id: 1,
      title: "Frontend Tech",
      description: "React, JavaScript (ES6+), CSS3, and HTML5 for interactive, responsive layouts.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
          <line x1="8" y1="21" x2="16" y2="21"></line>
          <line x1="12" y1="17" x2="12" y2="21"></line>
        </svg>
      )
    },
    {
      id: 2,
      title: "Backend Core",
      description: "Python and Django for developing clean, robust REST APIs and backend logic.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
          <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
          <line x1="6" y1="6" x2="6.01" y2="6"></line>
          <line x1="6" y1="18" x2="6.01" y2="18"></line>
        </svg>
      )
    },
    {
      id: 3,
      title: "Database Architectures",
      description: "PostgreSQL relational databases, SQL scripting, database indexing and query tuning.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
          <path d="M3 5V19A9 3 0 0 0 21 19V5"></path>
          <path d="M3 12A9 3 0 0 0 21 12"></path>
        </svg>
      )
    },
    {
      id: 4,
      title: "System Performance",
      description: "Decoupled web applications, server caching, security layers, and clean-code development.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3"></circle>
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
        </svg>
      )
    }
  ];

  return (
    <section id="about" className="about-section">
      {/* Massive Background Ghost Watermark */}
      <div className="watermark watermark-about">ABOUT</div>

      <div className="about-left">
        <div className="about-image-wrapper">
          <img src={process.env.PUBLIC_URL + '/about_bg.png'} alt="Sleek abstract geometry" />
          <div className="about-image-overlay"></div>
        </div>
      </div>

      <div className="about-right">
        <span className="subheading-tag">My Story</span>
        <h2 className="about-title">CREATIVE ENGINEERING</h2>
        
        <div className="about-bio">
          <p>
            I am a passionate Full-Stack Developer dedicated to crafting clean, 
            efficient, and high-performance digital solutions. My journey in software 
            engineering thrives on a mix of creative design and logical puzzle-solving.
          </p>
        </div>

        <div className="about-cta-block">
          <a href="#contact" className="btn-primary">Get In Touch</a>
          <a href="mailto:jagadeshwaran.jvj@gmail.com" className="btn-secondary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '0.5rem', display: 'inline-block', verticalAlign: 'middle' }}>
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
            Email Me
          </a>
        </div>

        <div className="benefits-grid">
          {skillsData.map((skill) => (
            <div key={skill.id} className="benefit-item">
              <div className="benefit-icon">
                {skill.icon}
              </div>
              <div className="benefit-content">
                <h4 className="benefit-title">{skill.title}</h4>
                <p className="benefit-desc">{skill.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;