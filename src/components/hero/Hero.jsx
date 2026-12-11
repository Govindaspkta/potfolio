import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Download, Terminal } from "lucide-react";
import { playSound } from "../../utils/sounds";
import { LUXURY_EASE } from "../../utils/motion";
import avatar from "../../assets/govinda.png";
import "./Hero.css";

const coreStack = [
  { name: "Python", pct: "95%" },
  { name: "Django", pct: "92%" },
  { name: "DRF", pct: "90%" },
  { name: "PostgreSQL", pct: "88%" },
  { name: "Redis", pct: "84%" },
  { name: "Docker", pct: "85%" },
];

const marqueeItems = [
  "Python Backend Architecture",
  "Django & REST APIs",
  "Enterprise CRM Systems",
  "PostgreSQL Optimization",
  "AI & ML Integration",
  "Multi-Tenant SaaS Design",
];

function AnimatedLetters({ text, className = "", delayOffset = 0 }) {
  return (
    <span className={`giant-name ${className}`} aria-label={text}>
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          className="char-span"
          initial={{ y: "105%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{
            duration: 0.7,
            delay: delayOffset + i * 0.045,
            ease: LUXURY_EASE,
          }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}

export default function Hero() {
  const heroRef = useRef(null);

  // GPU-accelerated scroll-linked motion (0 layout thrashing)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const firstNameX = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const lastNameX = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const ringScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -35]);

  const handleProjects = () => {
    playSound("success");
    const section = document.getElementById("projects");
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero" id="home" ref={heroRef}>
      <div className="hero-grid-bg" aria-hidden="true" />

      <div className="hero-full-wrap">
        {/* Top Editorial Meta Strip */}
        <motion.div
          className="hero-meta-bar"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: LUXURY_EASE }}
        >
          <div className="availability-pill">
            <span className="availability-dot" />
            Available for Full-Time &amp; Freelance
          </div>
          <span className="hero-location">Kathmandu, Nepal • Backend &amp; AI Systems</span>
        </motion.div>

        {/* Full-Width Kinetic Typography */}
        <div className="hero-kinetic-header">
          <motion.div className="kinetic-line" style={{ x: firstNameX }}>
            <AnimatedLetters text="Govinda" delayOffset={0.05} />
            <motion.div
              className="headline-pill"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.45, ease: LUXURY_EASE }}
            >
              <Terminal size={18} />
              <span>Python &amp; Django Architect</span>
            </motion.div>
          </motion.div>

          <motion.div className="kinetic-line kinetic-line-bottom" style={{ x: lastNameX }}>
            <AnimatedLetters
              text="Sapkota"
              className="giant-name-accent"
              delayOffset={0.22}
            />
          </motion.div>
        </div>

        {/* Balanced 3-Part Lower Stage */}
        <div className="hero-stage-grid">
          {/* Left: Pitch & CTA */}
          <motion.div
            className="hero-pitch"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: LUXURY_EASE }}
          >
            <p>
              I engineer <strong>resilient backend architectures</strong>, enterprise CRM engines, and scalable REST APIs using Python, Django, and PostgreSQL—turning complex data workflows into fast, reliable products.
            </p>
            <div className="hero-actions">
              <button className="btn-luxury-primary" onClick={handleProjects}>
                Explore Work <ArrowUpRight size={18} />
              </button>
              <a href="/Govinda_sapkota_Resume.pdf" className="btn-luxury-secondary" download>
                <Download size={17} /> Download CV
              </a>
            </div>
          </motion.div>

          {/* Center: Sculptural Portrait with Scroll-Morphing Botanical Ring */}
          <motion.div
            className="hero-portrait-stage"
            style={{ y: portraitY }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: LUXURY_EASE }}
          >
            <motion.svg
              className="morph-ring-svg"
              viewBox="0 0 200 200"
              style={{ rotate: ringRotate, scale: ringScale }}
            >
              <path
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeDasharray="4 4"
                d="M100,12 C148,12 188,52 188,100 C188,148 148,188 100,188 C52,188 12,148 12,100 C12,52 52,12 100,12 Z"
              />
              <path
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                d="M100,6 C132,14 176,34 190,72 C202,108 182,158 146,182 C110,204 56,192 26,158 C-2,124 4,68 34,36 C60,10 74,2 100,6 Z"
              />
            </motion.svg>

            <div className="hero-avatar-frame">
              <img src={avatar} alt="Govinda Sapkota" />
            </div>
          </motion.div>

          {/* Right: Compact Experience & Stack Card */}
          <motion.div
            className="hero-right-panel"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: LUXURY_EASE }}
          >
            <div className="panel-top-row">
              <span className="panel-tag">Production Experience</span>
              <span className="panel-exp">Autonomous Technology</span>
            </div>
            <p style={{ fontSize: "0.9rem", lineHeight: 1.55 }}>
              Built &amp; shipped an enterprise CRM backend with modular Django REST APIs, role-based JWT auth, and PostgreSQL.
            </p>
            <div className="skill-pill-grid">
              {coreStack.map((item) => (
                <div className="skill-chip" key={item.name}>
                  {item.name} <span>{item.pct}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-Bleed Continuous Marquee */}
      <div className="hero-marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span key={idx}>{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}