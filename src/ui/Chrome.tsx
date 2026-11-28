import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Eye } from 'lucide-react';
import { useStoryScroll } from '../scroll/ScrollContext';
import { useAccessibility } from '../context/AccessibilityContext';

const MARK = (
  <svg viewBox="0 0 64 64" className="h-6 w-6" aria-hidden="true">
    <path d="M32 6 L47 26 L32 58 L17 26 Z" fill="#00D4FF" opacity="0.9" />
    <path d="M32 6 L47 26 L32 31 Z" fill="#BFF4FF" />
  </svg>
);

const CHAPTERS = [
  { id: 'top', label: 'Start' },
  { id: 'problem', label: 'Problem' },
  { id: 'adapt', label: 'Adapts' },
  { id: 'form', label: 'Form' },
  { id: 'offline', label: 'Offline' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'get-started', label: 'Join' },
];

/**
 * Fixed chrome: brand mark, reduce-motion toggle, a read-progress bar, and a
 * chapter rail that doubles as navigation for the story.
 */
export default function Chrome() {
  const { progress } = useStoryScroll();
  const { reduceMotion, toggleReduceMotion } = useAccessibility();
  const [active, setActive] = useState(0);

  // Highlight whichever chapter currently owns the middle of the viewport.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const i = CHAPTERS.findIndex((c) => c.id === e.target.id);
          if (i >= 0) setActive(i);
        });
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    CHAPTERS.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40">
        <div className="flex items-center justify-between px-5 py-4 md:px-8">
          <a href="#top" className="flex items-center gap-2.5" aria-label="KYNIVA, back to top">
            {MARK}
            <span className="text-base font-extrabold tracking-wide">KYNIVA</span>
          </a>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleReduceMotion}
              aria-pressed={reduceMotion}
              className="rounded-full border border-ink-600 bg-ink-900/60 p-2 text-muted backdrop-blur transition hover:border-brand-edge hover:text-brand"
            >
              <Eye size={15} />
              <span className="sr-only">
                {reduceMotion ? 'Enable animation' : 'Reduce animation'}
              </span>
            </button>
            <a
              href="#get-started"
              className="rounded-full bg-brand px-4 py-2 text-sm font-bold text-ink-900 transition hover:brightness-110"
            >
              Start free
            </a>
          </div>
        </div>

        <motion.div
          className="h-px origin-left bg-brand"
          style={{ scaleX: progress }}
          aria-hidden="true"
        />
      </header>

      {/* Chapter rail — hidden on small screens where it would crowd the copy */}
      <nav
        className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 lg:flex"
        aria-label="Chapters"
      >
        {CHAPTERS.map((c, i) => (
          <a
            key={c.id}
            href={`#${c.id}`}
            className="group flex items-center justify-end gap-2.5"
            aria-current={i === active ? 'true' : undefined}
          >
            <span
              className={`text-[10px] uppercase tracking-wider transition-opacity ${
                i === active ? 'text-brand opacity-100' : 'text-muted-dark opacity-0 group-hover:opacity-100'
              }`}
            >
              {c.label}
            </span>
            <span
              className={`h-px transition-all ${
                i === active ? 'w-7 bg-brand' : 'w-3.5 bg-muted-dark group-hover:w-5 group-hover:bg-muted'
              }`}
            />
          </a>
        ))}
      </nav>
    </>
  );
}
