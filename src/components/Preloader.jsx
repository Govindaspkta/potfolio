import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./Preloader.css";

const LUXURY_EASE = [0.22, 1, 0.36, 1];
const WORDMARK = "Govinda.";

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const counterRef = useRef(null);

  useEffect(() => {
    const duration = 1350;
    let startTime = null;
    let rafId = null;

    const tick = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentVal = Math.round(eased * 100);

      if (counterRef.current) {
        counterRef.current.textContent = `${String(currentVal).padStart(2, "0")}%`;
      }

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <div className="editorial-preloader" aria-hidden="true">
          <motion.div
            className="curtain-panel curtain-top"
            initial={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.8, ease: LUXURY_EASE }}
          />
          <motion.div
            className="curtain-panel curtain-bottom"
            initial={{ y: "0%" }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.8, ease: LUXURY_EASE }}
          />

          <motion.div
            className="preloader-stage"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
          >
            <div className="preloader-meta">
              <span>Portfolio Edition &rsquo;26</span>
              <span className="accent">KTM • 27.7172° N</span>
            </div>

            <div className="preloader-center">
              {/* Counter-Rotating Circles around Bold "G" */}
              <div className="g-monogram-badge">
                <motion.svg
                  className="g-ring-outer"
                  viewBox="0 0 100 100"
                  fill="none"
                  initial={{ rotate: 0, scale: 0.75, opacity: 0 }}
                  animate={{ rotate: 220, scale: 1, opacity: 1 }}
                  transition={{ duration: 1.4, ease: LUXURY_EASE }}
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="46"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeDasharray="10 6 2 6"
                  />
                </motion.svg>

                <motion.svg
                  className="g-ring-inner"
                  viewBox="0 0 100 100"
                  fill="none"
                  initial={{ rotate: 0, scale: 0.8, opacity: 0 }}
                  animate={{ rotate: -180, scale: 1, opacity: 1 }}
                  transition={{ duration: 1.4, ease: LUXURY_EASE }}
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="46"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeDasharray="3 5"
                  />
                </motion.svg>

                <motion.span
                  className="g-letter"
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.55, delay: 0.1, ease: LUXURY_EASE }}
                >
                  G
                </motion.span>
              </div>

              {/* Staggered "Govinda." Wordmark */}
              <div className="preloader-wordmark">
                {WORDMARK.split("").map((char, index) => (
                  <motion.span
                    key={index}
                    className={`preloader-char ${char === "." ? "dot" : ""}`}
                    initial={{ y: "110%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.12 + index * 0.045,
                      ease: LUXURY_EASE,
                    }}
                  >
                    {char}
                  </motion.span>
                ))}
              </div>

              <motion.p
                className="preloader-subtitle"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.45, ease: LUXURY_EASE }}
              >
                Backend Engineering &amp; AI Systems
              </motion.p>
            </div>

            <div className="preloader-footer">
              <div className="preloader-counter-row">
                <span className="preloader-status-label">Initializing Architecture</span>
                <span className="preloader-counter" ref={counterRef}>
                  00%
                </span>
              </div>
              <div className="preloader-track">
                <motion.div
                  className="preloader-bar-fill"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1.35, ease: LUXURY_EASE }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}