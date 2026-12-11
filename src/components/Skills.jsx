import { motion } from "framer-motion";
import { playSound } from "../utils/sounds";
import "./Skills.css";

const LUXURY_EASE = [0.22, 1, 0.36, 1];

const skillCategories = [
  {
    category: "Backend",
    icon: "⚙️",
    skills: [
      { name: "Python", level: 0.95, label: "95%" },
      { name: "Django", level: 0.92, label: "92%" },
      { name: "DRF", level: 0.90, label: "90%" },
      { name: "FastAPI", level: 0.85, label: "85%" },
      { name: "Flask", level: 0.88, label: "88%" },
      { name: "REST APIs", level: 0.94, label: "94%" },
      { name: "JWT Auth", level: 0.90, label: "90%" },
    ],
  },
  {
    category: "Data Science",
    icon: "📊",
    skills: [
      { name: "NumPy", level: 0.85, label: "85%" },
      { name: "Pandas", level: 0.88, label: "88%" },
      { name: "Matplotlib", level: 0.86, label: "86%" },
      { name: "Seaborn", level: 0.82, label: "82%" },
      { name: "Scikit-learn", level: 0.80, label: "80%" },
      { name: "Jupyter Notebook", level: 0.88, label: "88%" },
    ],
  },
  {
    category: "Database",
    icon: "💾",
    skills: [
      { name: "PostgreSQL", level: 0.90, label: "90%" },
      { name: "SQLite", level: 0.85, label: "85%" },
      { name: "Redis", level: 0.82, label: "82%" },
      { name: "Database Design", level: 0.88, label: "88%" },
      { name: "Query Optimization", level: 0.86, label: "86%" },
    ],
  },
  {
    category: "Tools & DevOps",
    icon: "🛠️",
    skills: [
      { name: "Git / GitHub", level: 0.92, label: "92%" },
      { name: "Docker", level: 0.85, label: "85%" },
      { name: "Google OAuth", level: 0.86, label: "86%" },
      { name: "Linux Workflow", level: 0.87, label: "87%" },
    ],
  },
];

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="skills-full-wrap">
        <motion.div
          className="skills-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
        >
          <div>
            <span className="section-eyebrow">03 / Capabilities</span>
            <h2>Technical Arsenal</h2>
          </div>
          <p className="skills-subtitle">
            Core backend frameworks, data science tooling, and database systems I rely on in production.
          </p>
        </motion.div>

        <div className="skills-grid-wrapper">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.category}
              className="skill-category"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.6, delay: catIndex * 0.08, ease: LUXURY_EASE }}
            >
              <div className="category-header">
                <div className="category-title-group">
                  <span className="category-icon">{category.icon}</span>
                  <h3 className="category-title">{category.category}</h3>
                </div>
                <span className="category-count">{category.skills.length} tools</span>
              </div>

              <div className="category-skills">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skill.name}
                    className="skill-item"
                    onMouseEnter={() => playSound("hover")}
                    onClick={() => playSound("click")}
                  >
                    <div className="skill-name">
                      <h4>{skill.name}</h4>
                      <span className="skill-level">{skill.label}</span>
                    </div>

                    <div className="skill-bar">
                      <motion.div
                        className="skill-progress"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: skill.level }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                          duration: 0.85,
                          delay: 0.1 + skillIndex * 0.05,
                          ease: LUXURY_EASE,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="skills-stats"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
        >
          <div className="stat">
            <div className="stat-number">22+</div>
            <div className="stat-label">Technologies</div>
          </div>
          <div className="stat">
            <div className="stat-number">4</div>
            <div className="stat-label">Core Domains</div>
          </div>
          <div className="stat">
            <div className="stat-number">8+</div>
            <div className="stat-label">Shipped Projects</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}