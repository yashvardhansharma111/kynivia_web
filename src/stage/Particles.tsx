import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { MotionValue } from 'framer-motion';
import * as THREE from 'three';
import { PARTICLE_COUNT, SHAPES, shapeBlend } from './shapes';

/**
 * The page's main visual. Particles blend between pre-baked formations as
 * the document scrolls, so the field reads as one continuous transformation
 * rather than a set of separate scenes.
 */
export default function Particles({
  progress,
  reduceMotion,
}: {
  progress: MotionValue<number>;
  reduceMotion: boolean;
}) {
  const points = useRef<THREE.Points>(null);

  // Live buffer the loop writes into, seeded with the first formation.
  const positions = useMemo(() => Float32Array.from(SHAPES[0]), []);

  // Per-particle offsets so the drift never looks mechanical.
  const phases = useMemo(() => {
    const a = new Float32Array(PARTICLE_COUNT);
    for (let i = 0; i < PARTICLE_COUNT; i++) a[i] = Math.random() * Math.PI * 2;
    return a;
  }, []);

  useFrame((state, delta) => {
    const geo = points.current?.geometry;
    if (!geo) return;

    const dt = Math.min(delta, 0.05); // clamp after a tab-switch stall
    const { from, to, t } = shapeBlend(progress.get());
    const a = SHAPES[from];
    const b = SHAPES[to];
    const time = state.clock.elapsedTime;

    // Ease toward the blended target instead of snapping to it, so fast
    // scrolling trails rather than teleporting.
    const k = 1 - Math.exp(-5 * dt);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      const drift = reduceMotion ? 0 : Math.sin(time * 0.6 + phases[i]) * 0.07;

      const tx = a[i3] + (b[i3] - a[i3]) * t;
      const ty = a[i3 + 1] + (b[i3 + 1] - a[i3 + 1]) * t + drift;
      const tz = a[i3 + 2] + (b[i3 + 2] - a[i3 + 2]) * t;

      positions[i3] += (tx - positions[i3]) * k;
      positions[i3 + 1] += (ty - positions[i3 + 1]) * k;
      positions[i3 + 2] += (tz - positions[i3 + 2]) * k;
    }

    (geo.attributes.position as THREE.BufferAttribute).needsUpdate = true;

    if (points.current && !reduceMotion) {
      points.current.rotation.y += dt * 0.035;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color="#00D4FF"
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
