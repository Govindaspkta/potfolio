import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { playSound } from "../utils/sounds";
import TiltCard from "./TiltCard";
import "./Research.css";

const LUXURY_EASE = [0.22, 1, 0.36, 1];

const researchStudies = [
  {
    id: "ai-dependency",
    tabLabel: "Ongoing • AI in Programming",
    grantBadge: "Mini-Research • MBMC",
    statusLabel: "● Ongoing",
    statusType: "ongoing",
    title: "AI Dependency in Learning Programming Among IT Students at MBMC",
    affiliation:
      "Research Management Committee (RMC) • Madan Bhandari Memorial College (MBMC), Kathmandu",
    summary:
      "Investigating how reliance on generative AI coding tools shapes algorithmic problem-solving, debugging independence, code comprehension, and long-term retention among IT students at MBMC.",
    scope:
      "Survey and practical coding evaluation across undergraduate IT students at Madan Bhandari Memorial College.",
    focus:
      "Examining prompt-copying vs. conceptual scaffolding, debugging autonomy, over-reliance risks, and healthy AI-assisted study workflows.",
    oversight:
      "Conducted under academic research oversight at MBMC to inform practical guidance for programming coursework and labs.",
    meta: [
      { label: "Current Status", value: "Active / In Progress" },
      { label: "Institution", value: "Madan Bhandari Memorial College (MBMC)" },
      { label: "Target Cohort", value: "IT Students (Undergraduate)" },
      { label: "Core Theme", value: "AI Dependency & Coding Pedagogy" },
    ],
  },
  {
    id: "vcs-adoption",
    tabLabel: "Completed • Version Control",
    grantBadge: "UGC Funded Mini-Research",
    statusLabel: "● Completed",
    statusType: "completed",
    title: "Adoption of Version Control Systems Among BCA Students",
    affiliation:
      "Research Management Committee (RMC) • Madan Bhandari Memorial College (MBMC), Kathmandu",
    summary:
      "An empirical multi-campus study examining Git and GitHub adoption levels, branching workflows, collaboration bottlenecks, and curriculum readiness across BCA undergraduates in five Kathmandu colleges.",
    scope:
      "Cross-institutional survey and workflow evaluation conducted across 5 BCA colleges in Kathmandu Valley.",
    focus:
      "Evaluated CLI vs. GUI Git proficiency, pull-request collaboration habits, repository hygiene, and barriers preventing early adoption in academic software projects.",
    oversight:
      "Awarded under the University Grants Commission (UGC) Nepal Mini-Research Grant scheme, administered through RMC at MBMC.",
    meta: [
      { label: "Funding Body", value: "University Grants Commission (UGC), Nepal" },
      { label: "Administering Body", value: "Research Management Committee (RMC), MBMC" },
      { label: "Study Population", value: "BCA Students Across 5 Colleges in Kathmandu" },
      { label: "Grant Category", value: "Undergraduate Mini-Research Grant" },
    ],
  },
];

export default function Research() {
  const [activeId, setActiveId] = useState("ai-dependency");
  const [expanded, setExpanded] = useState(false);

  const study =
    researchStudies.find((item) => item.id === activeId) || researchStudies[0];

  const handleTabSelect = (id) => {
    playSound("click");
    setActiveId(id);
    setExpanded(false);
  };

  const toggleDetails = () => {
    playSound("click");
    setExpanded((prev) => !prev);
  };

  return (
    <section className="research-section" id="research">
      <div className="research-wrap">
        <motion.div
          className="research-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
        >
          <div>
            <span className="research-eyebrow">Academic &amp; Empirical Work</span>
            <h2>Research &amp; Mini-Studies</h2>
          </div>
          <p>
            Investigating how IT students learn, collaborate, and build independence with modern developer tools and AI assistants.
          </p>
        </motion.div>

        <div className="research-tabs" role="tablist" aria-label="Select research study">
          {researchStudies.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={activeId === item.id}
              className={`research-tab-btn ${activeId === item.id ? "active" : ""}`}
              onClick={() => handleTabSelect(item.id)}
            >
              {item.tabLabel}
            </button>
          ))}
        </div>

        <TiltCard
          key={study.id}
          className="research-card"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: LUXURY_EASE }}
          onMouseEnter={() => playSound("hover")}
        >
          <div>
            <div className="research-badges">
              <span className="grant-badge">{study.grantBadge}</span>
              <span
                className={`status-pill ${study.statusType === "ongoing" ? "ongoing" : ""}`}
              >
                {study.statusLabel}
              </span>
            </div>

            <h3 className="research-title">{study.title}</h3>
            <p className="research-affiliation">{study.affiliation}</p>
            <p className="research-summary">{study.summary}</p>

            <button
              type="button"
              className="study-toggle-btn"
              onClick={toggleDetails}
              aria-expanded={expanded}
            >
              {expanded ? "Hide Study Scope ▲" : "Inspect Scope & Methodology ▼"}
            </button>

            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  className="study-details-drawer"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: LUXURY_EASE }}
                >
                  <div className="study-detail-item">
                    <strong>Sample &amp; Scope</strong>
                    <p>{study.scope}</p>
                  </div>
                  <div className="study-detail-item">
                    <strong>Core Focus Areas</strong>
                    <p>{study.focus}</p>
                  </div>
                  <div className="study-detail-item">
                    <strong>Institutional Context</strong>
                    <p>{study.oversight}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <aside className="research-meta-panel" aria-label="Research Metadata">
            {study.meta.map((row) => (
              <div className="meta-row" key={row.label}>
                <span className="meta-label">{row.label}</span>
                <span className="meta-value">{row.value}</span>
              </div>
            ))}
          </aside>
        </TiltCard>
      </div>
    </section>
  );
}