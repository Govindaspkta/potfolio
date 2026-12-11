import { useState } from 'react';
import { motion } from 'framer-motion';
import { playSound } from '../utils/sounds';
import { LUXURY_EASE } from '../utils/motion';
import './Navbar.css';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const handleNavClick = () => {
    playSound('click');
    setOpen(false);
  };

  const handleHover = () => {
    playSound('hover');
  };

  return (
    <motion.div
      className="navbar-wrapper"
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: LUXURY_EASE }}
    >
      <nav className="navbar">
        <div className="navbar-container">
          <a href="#home" className="navbar-brand" onClick={handleNavClick}>
            <span className="brand-dot" />
            Govinda.
          </a>

          <button
            className={`hamburger ${open ? 'active' : ''}`}
            aria-label="Toggle Menu"
            aria-expanded={open}
            onClick={() => {
              playSound('click');
              setOpen(!open);
            }}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <div className={`nav-menu ${open ? 'active' : ''}`}>
            <a href="#home" className="nav-link" onClick={handleNavClick} onMouseEnter={handleHover}>Home</a>
            <a href="#about" className="nav-link" onClick={handleNavClick} onMouseEnter={handleHover}>About</a>
            <a href="#projects" className="nav-link" onClick={handleNavClick} onMouseEnter={handleHover}>Projects</a>
            <a href="#skills" className="nav-link" onClick={handleNavClick} onMouseEnter={handleHover}>Skills</a>
            <a href="#contact" className="nav-cta" onClick={handleNavClick} onMouseEnter={handleHover}>Let&apos;s Talk</a>
          </div>
        </div>
      </nav>
    </motion.div>
  );
}