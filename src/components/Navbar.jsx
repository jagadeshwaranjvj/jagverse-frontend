import React, { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        JAG<span>VERSE</span>
      </div>
      
      {/* Premium responsive burger menu toggle button */}
      <button 
        className={`navbar-burger ${isOpen ? 'active' : ''}`} 
        onClick={toggleMenu} 
        aria-label="Toggle navigation menu"
        aria-expanded={isOpen}
      >
        <span className="burger-line"></span>
        <span className="burger-line"></span>
        <span className="burger-line"></span>
      </button>

      {/* Responsive navigation links */}
      <div className={`navbar-menu-container ${isOpen ? 'open' : ''}`}>
        <ul className="navbar-links">
          <li><a href="#hero" onClick={closeMenu}>Home</a></li>
          <li><a href="#about" onClick={closeMenu}>About</a></li>
          <li><a href="#projects" onClick={closeMenu}>Projects</a></li>
          <li><a href="#contact" onClick={closeMenu}>Contact</a></li>
        </ul>
        <div className="navbar-cta">
          <a href="#contact" className="btn-navbar" onClick={closeMenu}>Let's Talk</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;