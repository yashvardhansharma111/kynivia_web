import { motion } from 'framer-motion';
import { useAccessibility } from '../context/AccessibilityContext';

/**
 * Word-by-word headline reveal. Each word rises out of an overflow mask,
 * which reads as deliberate rather than a plain fade.
 */
export default function Heading({
  text,
  className = '',
  accentFrom,
  as: Tag = 'h2',
}: {
  text: string;
  className?: string;
  /** Word index from which the accent gradient applies. */
  accentFrom?: number;
  as?: 'h1' | 'h2' | 'h3';
}) {
  const { reduceMotion } = useAccessibility();
  const words = text.split(' ');

  return (
    <Tag className={className}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className={
              accentFrom !== undefined && i >= accentFrom
                ? 'inline-block bg-gradient-to-r from-brand to-[#9BF0FF] bg-clip-text text-transparent'
                : 'inline-block'
            }
            initial={{ y: reduceMotion ? 0 : '115%' }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{
              duration: reduceMotion ? 0.01 : 0.7,
              delay: reduceMotion ? 0 : i * 0.055,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
