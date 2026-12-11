import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import "./CustomCursor.css";

export default function CustomCursor() {
  const [isPointerFine, setIsPointerFine] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth spring physics for the outer ring
  const ringX = useSpring(mouseX, { stiffness: 280, damping: 26, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 280, damping: 26, mass: 0.4 });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine)");
    setIsPointerFine(mediaQuery.matches);
    if (!mediaQuery.matches) return;

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleOver = (e) => {
      const target = e.target.closest("a, button, .project-card, .skill-item, .channel-card");
      setIsHovering(Boolean(target));
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mouseover", handleOver, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleOver);
    };
  }, [mouseX, mouseY]);

  if (!isPointerFine) return null;

  return (
    <>
      <motion.div
        className="luxury-cursor-dot"
        style={{ x: mouseX, y: mouseY }}
      />
      <motion.div
        className={`luxury-cursor-ring ${isHovering ? "is-hovering" : ""}`}
        style={{ x: ringX, y: ringY }}
      />
    </>
  );
}