import { useEffect, useRef } from 'react';

/**
 * Normalised pointer position (-1..1) tracked on `window`.
 *
 * The stage canvas is `pointer-events: none` so the story above it stays
 * clickable, which means R3F's own `state.pointer` never updates — it only
 * fires from events landing on the canvas. Listening on the window instead
 * is what keeps the parallax alive.
 */
export function usePointer() {
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    // Recentre when the cursor leaves, so the scene settles rather than
    // staying stuck at the last edge position.
    const onLeave = () => {
      pointer.current.x = 0;
      pointer.current.y = 0;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return pointer;
}
