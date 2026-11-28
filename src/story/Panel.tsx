import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useAccessibility } from '../context/AccessibilityContext';

/**
 * A full-height story beat.
 *
 * Each panel measures its own position in the viewport and fades/lifts its
 * content in and back out, so content is only solid while it is centred.
 * That is what makes the page read as one scrolling story rather than a
 * stack of static sections.
 */
export default function Panel({
  id,
  children,
  align = 'left',
  className = '',
}: {
  id?: string;
  children: ReactNode;
  align?: 'left' | 'center' | 'right';
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const { reduceMotion } = useAccessibility();

  // 0 as the panel enters from below, 1 as it leaves past the top
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.26, 0.74, 1],
    reduceMotion ? [1, 1, 1, 1] : [0, 1, 1, 0],
  );
  const y = useTransform(
    scrollYProgress,
    [0, 0.26, 0.74, 1],
    reduceMotion ? [0, 0, 0, 0] : [70, 0, 0, -70],
  );
  const scale = useTransform(
    scrollYProgress,
    [0, 0.26, 0.74, 1],
    reduceMotion ? [1, 1, 1, 1] : [0.96, 1, 1, 0.97],
  );

  const place =
    align === 'center'
      ? 'items-center text-center'
      : align === 'right'
        ? 'items-end text-right'
        : 'items-start text-left';

  return (
    <section
      id={id}
      ref={ref}
      className={`relative z-10 flex min-h-screen items-center ${className}`}
    >
      <div className="container mx-auto px-5 md:px-8">
        <motion.div
          style={{ opacity, y, scale }}
          className={`flex max-w-2xl flex-col ${place} ${
            align === 'center' ? 'mx-auto' : align === 'right' ? 'ml-auto' : ''
          }`}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}
