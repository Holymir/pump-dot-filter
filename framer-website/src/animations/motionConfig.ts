export const motionConfig = {
  variants: {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  },
  transition: {
    duration: 0.5,
    ease: [0.4, 0, 0.2, 1],
  },
};