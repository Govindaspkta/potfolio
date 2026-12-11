import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { LUXURY_EASE, VIEWPORT_CONFIG, staggerContainer, cardVariant } from "../utils/motion";
import profileImg from "../assets/govinda_spkta.jpeg";
import "./About.css";

const timeline = [
  {
    year: "2024 End",
    title: "Java & Spring Boot Foundations",
    desc: "Enterprise backend frameworks, OOP architecture, and microservices fundamentals.",
    type: "Milestone",
  },
  {
    year: "2025",
    title: "Python & Backend Systems",
    desc: "Deep dive into Python, RESTful API design, and relational database modeling.",
    type: "Milestone",
  },
  {
    year: "2025 Nov – 2026 Mar",
    title: "Backend Intern @ Autonomous Tech",
    desc: "Engineered and shipped a production CRM system using Django, DRF, and PostgreSQL.",
    type: "Experience",
  },
  {
    year: "2026",
    title: "Full-Stack & Data Products",
    desc: "Built Hamro Awaj, Stock Prediction Portal, QuizMaster, and multi-tenant finance tools.",
    type: "Projects",
  },
  {
    year: "2026 Now",
    title: "Backend Architecture & AI Integration",
    desc: "Scaling FastAPI & Django backends with caching, JWT security, and ML pipelines.",
    type: "Current",
  },
];

const stats = [
  { number: "300+", label: "Hours Coding Monthly" },
  { number: "8+", label: "Production Projects" },
  { number: "22+", label: "Core Technologies" },
  { number: "2", label: "Live Products" },
];

const philosophy = [
  { icon: "⚡", title: "Clean Architecture", desc: "Modular, readable, and maintainable codebases built to last." },
  { icon: "🤖", title: "Applied AI / ML", desc: "Integrating predictive models into real-world backend workflows." },
  { icon: "🔗", title: "Built to Scale", desc: "Optimized queries, Redis caching, and resilient API contracts." },
  { icon: "📚", title: "Continuous Craft", desc: "Iterative learning from foundational principles to production." },
];

const funFacts = [
  "🐧 Linux enthusiast & terminal-first builder",
  "☕ 3 cups of coffee = 1 shipped feature",
  "🎧 Lo-fi beats while debugging at 2 AM",
  "🚀 'Works on my machine' → Dockerized it",
  "🤖 Obsessed with LLM & ML architectures",
  "📊 Data visualization & NEPSE market nerd",
];

export default function About() {
  const timelineRef = useRef(null);

  // Scroll-linked timeline spine progress
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 65%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section className="about" id="about">
      <div className="about-full-wrap">
        {/* Editorial Header */}
        <motion.div
          className="about-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
        >
          <div>
            <span className="section-eyebrow">01 / Story &amp; Craft</span>
            <h2>Engineering Systems That Scale Quietly.</h2>
          </div>
          <p>
            From Java &amp; Python fundamentals to shipping production CRM platforms and AI-backed APIs—focused on clarity, speed, and reliability.
          </p>
        </motion.div>

        {/* Bento Bio + Stats */}
        <div className="about-bento-top">
          <motion.div
            className="about-bio-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.7, ease: LUXURY_EASE }}
          >
            <div className="about-profile-image">
              <img src={profileImg} alt="Govinda Sapkota" />
            </div>
            <div className="about-bio-text">
              <h3>Govinda Sapkota</h3>
              <span className="about-role-tag">Backend Engineer &amp; AI/ML Builder</span>
              <p>
                BCA graduate building resilient backend systems with Python, Django, and PostgreSQL. Following my backend internship at Autonomous Technology—where I helped ship a live enterprise CRM—I&apos;ve been focused on modular APIs, multi-tenant architectures, and practical machine learning integration.
              </p>
            </div>
          </motion.div>

          <motion.div
            className="about-stats-bento"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            {stats.map((stat, i) => (
              <motion.div key={i} className="about-stat-tile" variants={cardVariant}>
                <div className="about-stat-number">{stat.number}</div>
                <div className="about-stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Scroll-Drawn Career Timeline */}
        <div className="timeline-section" ref={timelineRef}>
          <h3 className="subsection-heading">Career &amp; Build Journey</h3>

          <div className="timeline-wrapper">
            <div className="timeline-track" />
            <motion.div
              className="timeline-progress-line"
              style={{ scaleY: smoothProgress }}
            />

            {timeline.map((item, i) => (
              <motion.div
                key={i}
                className="timeline-item"
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.6, delay: i * 0.07, ease: LUXURY_EASE }}
              >
                <div className="timeline-node" />
                <div className="timeline-card">
                  <div className="timeline-meta">
                    <span className="timeline-year">{item.year}</span>
                    <span className="timeline-badge">{item.type}</span>
                  </div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Engineering Philosophy */}
        <h3 className="subsection-heading">Engineering Principles</h3>
        <motion.div
          className="philosophy-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
        >
          {philosophy.map((item, i) => (
            <motion.div key={i} className="philosophy-card" variants={cardVariant}>
              <div className="philosophy-icon">{item.icon}</div>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Dark Olive Editorial Banner: Current Focus + Fun Facts */}
        <motion.div
          className="focus-editorial-box"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
        >
          <div>
            <h3>Currently Focused On</h3>
            <div className="focus-list">
              <div className="focus-row">
                <span>🤖</span>
                <div>
                  <h4>AI / ML Integration</h4>
                  <p>Building intelligent backend pipelines with TensorFlow &amp; scikit-learn.</p>
                </div>
              </div>
              <div className="focus-row">
                <span>⚡</span>
                <div>
                  <h4>High-Throughput APIs</h4>
                  <p>FastAPI, Django REST, PostgreSQL indexing, and Redis caching strategies.</p>
                </div>
              </div>
              <div className="focus-row">
                <span>🎯</span>
                <div>
                  <h4>Open to Opportunities</h4>
                  <p>Full-time Backend Engineering roles &amp; high-impact freelance builds.</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3>Beyond the Terminal</h3>
            <div className="funfacts-chips">
              {funFacts.map((fact, i) => (
                <span key={i} className="funfact-pill">
                  {fact}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}