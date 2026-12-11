import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function TiltCard({
  children,
  className = "",
  style = {},
  initial,
  animate,
  transition,
  onMouseEnter,
}) {
  const cardRef = useRef(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springX = useSpring(mouseX, { stiffness: 260, damping: 24 });
  const springY = useSpring(mouseY, { stiffness: 260, damping: 24 });

  const rotateX = useTransform(springY, [0, 1], ["7deg", "-7deg"]);
  const rotateY = useTransform(springX, [0, 1], ["-7deg", "7deg"]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width;
    const yPct = (e.clientY - rect.top) / rect.height;
    mouseX.set(xPct);
    mouseY.set(yPct);
    cardRef.current.style.setProperty("--sheen-x", `${xPct * 100}%`);
    cardRef.current.style.setProperty("--sheen-y", `${yPct * 100}%`);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    if (cardRef.current) {
      cardRef.current.style.setProperty("--sheen-x", `50%`);
      cardRef.current.style.setProperty("--sheen-y", `50%`);
    }
  };

  return (
    <motion.article
      ref={cardRef}
      className={`tilt-card-shell ${className}`}
      initial={initial}
      animate={animate}
      transition={transition}
      onMouseEnter={onMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        ...style,
        rotateX,
        rotateY,
        transformPerspective: 950,
        transformStyle: "preserve-3d",
        willChange: "transform",
      }}
    >
      <div className="tilt-sheen" aria-hidden="true" />
      {children}
    </motion.article>
  );
}