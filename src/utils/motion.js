// GPU-accelerated human spring & editorial easing presets
export const LUXURY_EASE = [0.22, 1, 0.36, 1];

export const SPRING_TACTILE = {
  type: "spring",
  stiffness: 260,
  damping: 24,
  mass: 0.9,
};

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.15, // Triggers smoothly before user reaches middle of screen
};

export const fadeUpVariant = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay,
      ease: LUXURY_EASE,
    },
  }),
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const cardVariant = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: LUXURY_EASE,
    },
  },
};