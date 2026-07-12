import React from 'react';

const Hero = () => {
  return (
    <section id="hero" className="hero-section">
      {/* Massive Background Ghost Watermark */}
      <div className="watermark watermark-hero">HERO</div>

      <div className="hero-content">
        <span className="subheading-tag">Welcome to my universe</span>
        <h1 className="hero-title">
          Hi, I'm <br />
          <span>JAGADESHWARAN</span>
        </h1>
        <h2 className="hero-subtitle" style={{ fontSize: '1.8rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '1.5rem', fontFamily: 'var(--font-header)', letterSpacing: '0.5px' }}>
          Full-Stack Software Engineer
        </h2>
        <p className="hero-description">
          I build high-performance web architectures, designing beautiful frontend 
          interfaces powered by robust, scalable backend systems.
        </p>
        <div className="hero-cta-group">
          <a href="#projects" className="btn-primary">Explore Projects</a>
          <a href="#contact" className="btn-secondary">Get In Touch</a>
        </div>
        
        <div className="hero-contact-highlights">
          <a href="tel:9445767128" className="hero-contact-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
            9445767128
          </a>
          <a href="mailto:jagadeshwaran.jvj@gmail.com" className="hero-contact-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
            jagadeshwaran.jvj@gmail.com
          </a>
          <a href="https://www.linkedin.com/in/jagadeshwaran-j-0135043bb" target="_blank" rel="noopener noreferrer" className="hero-contact-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
              <rect x="2" y="9" width="4" height="12"></rect>
              <circle cx="4" cy="4" r="2"></circle>
            </svg>
            LinkedIn
          </a>
        </div>
      </div>

      <div className="hero-image-side">
        <div className="hero-image-wrapper">
          <div className="hero-image-card">
            <img src={process.env.PUBLIC_URL + '/hero_graphic.png'} alt="Creative code graphic" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;