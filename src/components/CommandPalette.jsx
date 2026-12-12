import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { playSound } from "../utils/sounds";
import "./CommandPalette.css";

const LUXURY_EASE = [0.22, 1, 0.36, 1];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        playSound("click");
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const jumpTo = (id) => {
    playSound("click");
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const copyEmail = () => {
    navigator.clipboard.writeText("sapgovinda05@gmail.com");
    playSound("success");
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
      setOpen(false);
    }, 900);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="cmd-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            className="cmd-modal"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.28, ease: LUXURY_EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cmd-header">
              <span>Quick Navigation</span>
              <span className="cmd-shortcut">ESC</span>
            </div>

            <div className="cmd-list">
              <button type="button" className="cmd-item" onClick={() => jumpTo("projects")}>
                <span>🚀 Explore Featured Projects</span>
                <span className="cmd-shortcut">Section</span>
              </button>
              <button type="button" className="cmd-item" onClick={() => jumpTo("architecture")}>
                <span>⚡ Test Live API Sandbox</span>
                <span className="cmd-shortcut">Interactive</span>
              </button>
              <button type="button" className="cmd-item" onClick={copyEmail}>
                <span>{copied ? "✅ Email Copied!" : "📧 Copy Email (sapgovinda05@gmail.com)"}</span>
                <span className="cmd-shortcut">Copy</span>
              </button>
              <button type="button" className="cmd-item" onClick={() => jumpTo("research")}>
                <span>📚 View UGC Mini-Research</span>
                <span className="cmd-shortcut">Section</span>
              </button>
              <a
                href="https://github.com/Govindaspkta"
                target="_blank"
                rel="noopener noreferrer"
                className="cmd-item"
                onClick={() => setOpen(false)}
              >
                <span>💻 Open GitHub Profile</span>
                <span className="cmd-shortcut">↗</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}