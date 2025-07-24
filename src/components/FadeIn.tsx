"use client";
import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";

export default function FadeIn({ children }: { children: ReactNode }) {
  const shouldReduce = useReducedMotion();

  if (shouldReduce) {
    // No JS animation if user prefers reduced motion
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
      style={{ willChange: "transform, opacity" }}
    >
      {children}
    </motion.div>
  );
}
