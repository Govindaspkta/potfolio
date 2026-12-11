import { motion } from "framer-motion";
import { playSound } from "../utils/sounds";
import "./Footer.css";

const LUXURY_EASE = [0.22, 1, 0.36, 1];

export default function Footer() {
  const handleLinkHover = () => {
    playSound("hover");
  };

  const scrollToTop = () => {
    playSound("click");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-full-wrap">
        <motion.div
          className="footer-content"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: LUXURY_EASE }}
        >
          {/* Brand Column */}
          <div className="footer-brand">
            <h3>Govinda Sapkota.</h3>
            <p>
              Backend Engineer &amp; AI/ML Builder crafting reliable APIs, enterprise systems, and thoughtful software.
            </p>
            <span className="footer-tagline">Python • Django • PostgreSQL</span>
          </div>

          {/* Navigation */}
          <div className="footer-col">
            <h4>Navigation</h4>
            <a href="#home" onMouseEnter={handleLinkHover}>Home</a>
            <a href="#about" onMouseEnter={handleLinkHover}>About</a>
            <a href="#projects" onMouseEnter={handleLinkHover}>Projects</a>
            <a href="#skills" onMouseEnter={handleLinkHover}>Skills</a>
            <a href="#contact" onMouseEnter={handleLinkHover}>Contact</a>
          </div>

          {/* Direct Contact */}
          <div className="footer-col">
            <h4>Contact</h4>
            <a href="mailto:sapgovinda05@gmail.com" onMouseEnter={handleLinkHover}>
              sapgovinda05@gmail.com
            </a>
            <a href="tel:+9779843974443" onMouseEnter={handleLinkHover}>
              +977 9843974443
            </a>
            <span>Kathmandu, Nepal</span>
          </div>

          {/* Socials */}
          <div className="footer-col">
            <h4>Profiles</h4>
            <a
              href="https://github.com/Govindaspkta"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={handleLinkHover}
            >
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/govinda-sapkota"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={handleLinkHover}
            >
              LinkedIn ↗
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={handleLinkHover}
            >
              Twitter / X ↗
            </a>
          </div>
        </motion.div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Govinda Sapkota. Crafted with precision.</p>
          <button type="button" className="back-to-top" onClick={scrollToTop}>
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}