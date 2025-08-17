import React from 'react';
import './App.css';
import About from './pages/About.jsx';
import Achievement from './pages/Achievement.jsx';
import Contact from './pages/Contact.jsx';
import Button from './components/Button.jsx';
import './components/Button.css';
import Youshouldknow from './pages/Youshouldknow.jsx';

function App() {
  return (
    <>
      <header>
        <a href="#" className="brand" data-aos="zoom-in" data-aos-duration="1000">ABEL</a>
        <div className="menu-btn"></div>
        <nav className="navigation">
          <a href="#main" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="100">Home</a>
          <a href="#about" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">About</a>
          <a href="#achievement" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300">Achievement</a>
          <a href="#youshouldknow" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="500">Shh</a>
          <a href="#contact" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="600">Contact</a>
        </nav>
      </header>

      <section className="main" id="main">
        <div className="content">
          <h2 data-aos="fade-right" data-aos-duration="1000" data-aos-delay="800">
            This is<br /><span>ABEL</span>
          </h2>
          <div className="animated-text" data-aos="fade-left" data-aos-duration="1000" data-aos-delay="900">
            <h3>Designer</h3>
            <h3>Web Developer</h3>
          </div>
        </div>
      </section>
      
      <div>
        <About />
        <Achievement />
        <Youshouldknow />
        <Contact />
      </div>
    </>
  );
}

export default App