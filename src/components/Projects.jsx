import React, { useState, useEffect } from 'react';

const defaultMockProjects = [
  {
    id: '1',
    title: "StudyShelf",
    description: "An e-commerce web application designed for browsing and purchasing exam preparation books, featuring dynamic cart management.",
    tags: ["React", "Django", "PostgreSQL"],
    liveLink: "#",
    codeLink: "#",
    iconType: "book"
  },
  {
    id: '2',
    title: "Eaterido",
    description: "A full-stack, multi-role order management and tracking web application featuring secure role-based routing, dynamic client-side code-splitting, global state management via the Context API, and a modern glassmorphic interface architecture.",
    tags: ["React", "React Router", "Context API", "CSS Modules"],
    liveLink: "#",
    codeLink: "#",
    iconType: "shopping-bag"
  }
];

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  // SVG Icons lookup table based on iconType field
  const getIcon = (type) => {
    switch (type) {
      case 'shopping-bag':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>
        );
      case 'book':
      default:
        return (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
          </svg>
        );
    }
  };

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';
        const response = await fetch(`${apiUrl}/projects`);
        if (response.ok) {
          const data = await response.json();
          // The backend returns an object with format: { projects: [...] }
          if (data && data.projects) {
            setProjects(data.projects);
          } else {
            setProjects(defaultMockProjects);
          }
        } else {
          setProjects(defaultMockProjects);
        }
      } catch (error) {
        console.error("Error fetching projects from backend, using mock fallback:", error);
        setProjects(defaultMockProjects);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return (
    <section id="projects" className="projects-section">
      {/* Massive Background Ghost Watermark */}
      <div className="watermark watermark-projects">WORK</div>

      <div className="projects-left">
        <span className="subheading-tag">My Work</span>
        <h2 className="projects-title">FEATURED PROJECTS</h2>
        <p className="projects-summary">
          Explore my latest projects, demonstrating full-stack engineering proficiency. 
          I design elegant frontend user experiences powered by secure, high-performance backends.
        </p>
        <a href="#contact" className="btn-primary">
          Let's Work Together
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </a>
      </div>

      <div className="projects-right">
        {loading ? (
          <div className="projects-loading-spinner" style={{ color: 'var(--accent-primary)', textAlign: 'center', gridColumn: 'span 2', padding: '3rem' }}>
            <div className="spinner" style={{ border: '3px solid rgba(0, 225, 217, 0.1)', borderTop: '3px solid var(--accent-primary)', borderRadius: '50%', width: '40px', height: '40px', margin: '0 auto 1rem auto', animation: 'spin 1s linear infinite' }}></div>
            <p>Loading projects...</p>
          </div>
        ) : (
          <div className="showcase-grid">
            {projects.map((project) => (
              <div key={project.id} className="showcase-card glass-card">
                <div className="card-icon-box">
                  {getIcon(project.iconType)}
                </div>
                <h3 className="showcase-card-title">{project.title}</h3>
                <p className="showcase-card-desc">{project.description}</p>
                
                <div className="card-tags">
                  {project.tags.map((tag, index) => (
                    <span key={index} className="card-tag">{tag}</span>
                  ))}
                </div>

                <div className="card-links">
                  <a href={project.liveLink} className="card-link primary-link">
                    Live Demo
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                      <polyline points="15 3 21 3 21 9"></polyline>
                      <line x1="10" y1="14" x2="21" y2="3"></line>
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;