import React from 'react';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h3>JAG<span>VERSE</span></h3>
          <p>Engineering premium web experiences with scalable full-stack architectures.</p>
        </div>
        
        <div className="footer-socials">
          <h4>Connect</h4>
          <ul className="social-links-list">
            <li>
              <a href="https://www.linkedin.com/in/jagadeshwaran-j-0135043bb" target="_blank" rel="noopener noreferrer" className="social-item">
                LinkedIn
              </a>
            </li>
            <li>
              <a href="mailto:jagadeshwaran.jvj@gmail.com" className="social-item">
                Email
              </a>
            </li>
            <li>
              <a href="tel:9445767128" className="social-item">
                Call
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-copyright">
        <p>&copy; {new Date().getFullYear()} JAGVERSE. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;