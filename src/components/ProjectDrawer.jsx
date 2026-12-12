import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { playSound } from "../utils/sounds";
import "./ProjectDrawer.css";

const LUXURY_EASE = [0.22, 1, 0.36, 1];

export default function ProjectDrawer({ project, onClose }) {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (project) window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <motion.aside
            className="drawer-panel"
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: LUXURY_EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="drawer-top">
                <span className="section-eyebrow" style={{ margin: 0 }}>
                  {project.category}
                </span>
                <button
                  type="button"
                  className="drawer-close"
                  aria-label="Close details"
                  onClick={() => {
                    playSound("click");
                    onClose();
                  }}
                >
                  ✕
                </button>
              </div>

              <h3 className="drawer-title">
                {project.icon} {project.title}
              </h3>
              <p>{project.description}</p>

              <div className="drawer-block">
                <h4>System Architecture</h4>
                <p>
                  {project.architecture ||
                    "Modular REST API layer backed by normalized relational schemas, token authentication, and indexed query paths."}
                </p>
              </div>

              <div className="drawer-block alt">
                <h4>Key Engineering Outcome</h4>
                <p>
                  {project.outcome ||
                    "Delivered predictable sub-50ms API responses under concurrent load with clean separation of service and data layers."}
                </p>
              </div>

              <div className="tech-stack" style={{ marginTop: "1.25rem" }}>
                {project.tech.map((t) => (
                  <span key={t} className="tech-badge">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="drawer-actions">
              {project.link !== "#" && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-btn view-btn"
                >
                  Visit Live ↗
                </a>
              )}
              {project.github && project.github !== "#" && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-btn github-btn"
                >
                  GitHub Source ↗
                </a>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}