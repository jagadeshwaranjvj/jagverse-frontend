import React from 'react';
import './styles/style.css'; // Importing your global external CSS theme layout
import Navbar from './components/Navbar';
import Hero from './components/Hero'
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer'
function App() {
  return (
    <div className="app-container">
      <Navbar />

      {/* This main wrapper will handle page layout spacing via external CSS */}
      <main className="main-content">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;