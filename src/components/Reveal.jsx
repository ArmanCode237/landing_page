import { motion } from "motion/react";

export default function Reveal({
  children,
  delay = 0,
  y = 60,
}) {
  return (
    <motion
      initial={{
        opacity: 0,
        y,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration: 0.8,
        delay,
        ease: "easeOut",
      }}
    >
      {children}
    </motion>
  );
}