import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { MotionValue } from 'framer-motion';
import * as THREE from 'three';

const ACCENT = new THREE.Color('#00D4FF');
const DEEP = new THREE.Color('#2A6CF5');

const damp = (a: number, b: number, l: number, dt: number) =>
  THREE.MathUtils.lerp(a, b, 1 - Math.exp(-l * dt));

/**
 * Solid gem at the centre of the particle field. It is only fully present
 * while the particles hold the crystal formation — it fades out when they
 * disperse so the two never fight each other.
 */
export default function Core({
  progress,
  reduceMotion,
}: {
  progress: MotionValue<number>;
  reduceMotion: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const mat = useRef<THREE.MeshPhysicalMaterial>(null);
  const inner = useRef<THREE.MeshBasicMaterial>(null);
  const spin = useRef(0);
  const shown = useRef({ o: 0, s: 0.6 });

  useFrame((_, delta) => {
    if (!group.current) return;
    const dt = Math.min(delta, 0.05);
    const p = progress.get();

    // Peaks around the crystal formation (p ~0.25) and again at the
    // converged finale (p ~1), absent in between.
    const nearCrystal = Math.max(0, 1 - Math.abs(p - 0.25) / 0.2);
    const nearFinale = Math.max(0, 1 - Math.abs(p - 1.0) / 0.18);
    const presence = Math.min(1, nearCrystal + nearFinale);

    shown.current.o = damp(shown.current.o, presence, 4, dt);
    shown.current.s = damp(shown.current.s, 0.6 + presence * 0.5, 4, dt);

    if (!reduceMotion) spin.current += dt * (0.25 + p * 0.7);

    group.current.rotation.y = spin.current;
    group.current.scale.setScalar(shown.current.s);
    group.current.visible = shown.current.o > 0.01;

    if (mat.current) {
      mat.current.opacity = shown.current.o;
      mat.current.emissiveIntensity = 0.25 + shown.current.o * 0.8;
      mat.current.color.lerpColors(DEEP, ACCENT, shown.current.o);
    }
    if (inner.current) inner.current.opacity = shown.current.o * 0.55;
  });

  return (
    <group ref={group}>
      <mesh scale={[0.62, 1.3, 0.62]}>
        <octahedronGeometry args={[1, 0]} />
        <meshPhysicalMaterial
          ref={mat}
          transparent
          opacity={0}
          color="#8FE9FF"
          emissive={ACCENT}
          emissiveIntensity={0.3}
          metalness={0.1}
          roughness={0.08}
          transmission={0.7}
          thickness={1.4}
          ior={1.9}
          clearcoat={1}
          flatShading
        />
      </mesh>
      <mesh scale={[0.3, 0.66, 0.3]}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial ref={inner} color={ACCENT} transparent opacity={0} />
      </mesh>
    </group>
  );
}
