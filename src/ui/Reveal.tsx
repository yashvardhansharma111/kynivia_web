import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { useAccessibility } from '../context/AccessibilityContext';

/** Shared scroll-reveal so every element uses the same motion vocabulary. */
export default function Reveal({
  children,
  delay = 0,
  y = 20,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const { reduceMotion } = useAccessibility();

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduceMotion ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{
        duration: reduceMotion ? 0.01 : 0.6,
        delay: reduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
