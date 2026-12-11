import { useState } from "react";
import { motion } from "framer-motion";
import { playSound } from "../utils/sounds";
import TiltCard from "./TiltCard";
import "./Projects.css";

const LUXURY_EASE = [0.22, 1, 0.36, 1];

const projectsData = [
  {
    id: 1,
    title: "Enterprise CRM System",
    category: "Live Production",
    filterKey: "live",
    description:
      "Production Customer Relationship Management platform engineered during my backend internship—featuring role-based access, lead pipelines, and PostgreSQL optimization.",
    tech: ["Django", "DRF", "React", "PostgreSQL"],
    status: "Live",
    link: "https://crm.autonomoustechnology.net/",
    github: "#",
    icon: "💼",
  },
  {
    id: 2,
    title: "Hamro Awaj",
    category: "Civic Tech • Live",
    filterKey: "live",
    description:
      "Public complaint and grievance management platform enabling real-time issue reporting, status tracking, and Redis-cached API performance.",
    tech: ["Django", "React", "PostgreSQL", "Redis"],
    status: "Live",
    link: "https://complaint-mgmnt-sys.vercel.app/",
    github: "https://github.com/Govindaspkta/complaint-management-system",
    icon: "📢",
  },
  {
    id: 3,
    title: "Stock Prediction Portal",
    category: "AI & Data Science",
    filterKey: "ai",
    description:
      "Machine learning market forecasting portal combining Pandas/Scikit-learn data pipelines with interactive visualizations and a Django API layer.",
    tech: ["Python", "Django", "Pandas", "Scikit-learn", "React"],
    status: "Complete",
    link: "https://github.com/Govindaspkta/stock-prediction-portal",
    github: "https://github.com/Govindaspkta/stock-prediction-portal",
    icon: "📈",
  },
  {
    id: 4,
    title: "QuizMaster Engine",
    category: "Real-Time Web App",
    filterKey: "fullstack",
    description:
      "Interactive competitive quiz system powered by Flask, Redis leaderboards, and PostgreSQL analytics for instant score aggregation.",
    tech: ["Flask", "React", "Redis", "PostgreSQL"],
    status: "Complete",
    link: "https://github.com/Govindaspkta/Quiz-Master",
    github: "https://github.com/Govindaspkta/Quiz-Master",
    icon: "🎯",
  },
  {
    id: 5,
    title: "Travelling Booking App",
    category: "Full-Stack Platform",
    filterKey: "fullstack",
    description:
      "End-to-end tour and destination booking web application featuring itinerary management, user authentication, and responsive UI.",
    tech: ["Django", "JavaScript", "HTML/CSS", "SQLite"],
    status: "Complete",
    link: "https://github.com/Govindaspkta/Travel-Booking-Application",
    github: "https://github.com/Govindaspkta/Travel-Booking-Application",
    icon: "✈️",
  },
  {
    id: 6,
    title: "Online Book Store",
    category: "E-Commerce System",
    filterKey: "fullstack",
    description:
      "Digital bookstore with automated inventory control, order workflows, and relational MySQL schema design.",
    tech: ["PHP", "MySQL", "JavaScript", "CSS3"],
    status: "Complete",
    link: "#",
    github: "https://github.com/Govindaspkta",
    icon: "📚",
  },
];

const filters = [
  { id: "all", label: "All Work" },
  { id: "live", label: "Live Products" },
  { id: "ai", label: "AI & Data" },
  { id: "fullstack", label: "Full-Stack" },
];

const impactStats = [
  { number: "8+", label: "Projects Built", desc: "End-to-end applications" },
  { number: "2", label: "Live Products", desc: "Active in production" },
  { number: "20+", label: "GitHub Repos", desc: "Open-source & research" },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects =
    activeFilter === "all"
      ? projectsData
      : projectsData.filter((p) => p.filterKey === activeFilter);

  const handleFilterChange = (id) => {
    playSound("click");
    setActiveFilter(id);
  };

  return (
    <section className="projects" id="projects">
      <div className="projects-full-wrap">
        <motion.div
          className="projects-top-bar"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
        >
          <div>
            <span className="section-eyebrow">02 / Selected Builds</span>
            <h2>Featured Projects</h2>
            <p className="projects-subtitle">
              Production CRM backends, civic platforms, and ML-powered applications built for reliability.
            </p>
          </div>

          <div className="project-filters" role="tablist" aria-label="Filter projects">
            {filters.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-btn ${isActive ? "active" : ""}`}
                  onClick={() => handleFilterChange(tab.id)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectTab"
                      className="filter-active-pill"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="projects-grid">
          {filteredProjects.map((project, idx) => (
            <TiltCard
              key={`${activeFilter}-${project.id}`}
              className="project-card"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.05,
                ease: LUXURY_EASE,
              }}
              onMouseEnter={() => playSound("hover")}
            >
              <div>
                <div className="project-card-top">
                  <div className="project-icon-box">{project.icon}</div>
                  <span
                    className={`status-badge status-${project.status.toLowerCase()}`}
                  >
                    {project.status === "Live" && <span className="status-dot" />}
                    {project.status}
                  </span>
                </div>

                <div className="project-content" style={{ marginTop: "1.25rem" }}>
                  <span className="project-category-tag">{project.category}</span>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>

                  <div className="tech-stack">
                    {project.tech.map((t) => (
                      <span key={t} className="tech-badge">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="project-links">
                {project.link !== "#" && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-btn view-btn"
                    onClick={() => playSound("click")}
                  >
                    {project.status === "Live" ? "Visit Live" : "View Build"} ↗
                  </a>
                )}
                {project.github && project.github !== "#" && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-btn github-btn"
                    onClick={() => playSound("click")}
                  >
                    Source ↗
                  </a>
                )}
              </div>
            </TiltCard>
          ))}
        </div>

        <motion.div
          className="impact-strip"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
        >
          <div className="impact-lead">
            <h3>Engineering Impact</h3>
            <p>Consistent delivery from database schema to live deployment.</p>
          </div>

          {impactStats.map((stat, idx) => (
            <div className="impact-metric" key={idx}>
              <div>
                <div className="impact-number">{stat.number}</div>
                <div className="impact-label">{stat.label}</div>
                <div className="impact-desc">{stat.desc}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}