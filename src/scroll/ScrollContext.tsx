import { createContext, useContext, type ReactNode } from 'react';
import { useScroll, useSpring, type MotionValue } from 'framer-motion';

interface ScrollState {
  /** Raw document scroll progress, 0 at the top and 1 at the bottom. */
  raw: MotionValue<number>;
  /** Spring-smoothed progress. Everything visual reads this one. */
  progress: MotionValue<number>;
}

const Ctx = createContext<ScrollState | null>(null);

export function useStoryScroll(): ScrollState {
  const v = useContext(Ctx);
  if (!v) throw new Error('useStoryScroll must be used inside <ScrollProvider>');
  return v;
}

/**
 * One source of truth for scroll position.
 *
 * The whole page is a single narrative, so progress is measured across the
 * entire document rather than per-section. The spring removes wheel and
 * trackpad jitter before it reaches WebGL, which otherwise shows up as
 * visible stepping in the 3D.
 */
export function ScrollProvider({ children }: { children: ReactNode }) {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 26,
    restDelta: 0.0004,
  });

  return <Ctx.Provider value={{ raw: scrollYProgress, progress }}>{children}</Ctx.Provider>;
}
