import { motion } from "framer-motion";
import { Briefcase, Database, Server, ShieldCheck } from "lucide-react";
import { LUXURY_EASE } from "../../utils/motion";
import "./Hero.css";
import avatar from "../../assets/govinda.png";

const skills = [
  { name: "Python", level: 0.95, label: "95%" },
  { name: "Django", level: 0.92, label: "92%" },
  { name: "DRF", level: 0.90, label: "90%" },
  { name: "PostgreSQL", level: 0.88, label: "88%" },
];

export default function HeroDashboard() {
  return (
    <motion.div
      className="hero-dashboard"
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.2, ease: LUXURY_EASE }}
    >
      <div className="profile-card">
        <div className="profile-image">
          <img src={avatar} alt="Govinda Sapkota" />
        </div>
        <h2>Govinda Sapkota</h2>
        <p>Python Backend Engineer</p>
        <div className="profile-status">
          <span></span> Available for Work
        </div>
      </div>

      <div className="dashboard-header">
        <div>
          <span className="dashboard-label">Current Focus</span>
          <h3>Backend Architecture</h3>
          <p>Building scalable business software.</p>
        </div>
        <div className="status-circle"></div>
      </div>

      <div className="experience-card">
        <Briefcase size={18} />
        <div>
          <strong>Autonomous Technology</strong>
          <span>Backend Developer Intern</span>
        </div>
      </div>

      <div className="dashboard-skills">
        {skills.map((skill, idx) => (
          <div className="dashboard-skill" key={skill.name}>
            <div className="dashboard-skill-top">
              <span>{skill.name}</span>
              <span>{skill.label}</span>
            </div>
            <div className="dashboard-progress">
              <motion.div
                className="dashboard-progress-fill"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: skill.level }}
                transition={{ duration: 1, delay: 0.35 + idx * 0.1, ease: LUXURY_EASE }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-footer">
        <div><Server size={15} /> REST APIs</div>
        <div><Database size={15} /> PostgreSQL</div>
        <div><ShieldCheck size={15} /> Auth &amp; JWT</div>
      </div>
    </motion.div>
  );
}