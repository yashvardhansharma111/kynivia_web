import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { usePointer } from './usePointer';
import type { MotionValue } from 'framer-motion';
import * as THREE from 'three';

const damp = (a: number, b: number, l: number, dt: number) =>
  THREE.MathUtils.lerp(a, b, 1 - Math.exp(-l * dt));

/** Camera keyframes matched to the five particle formations. */
const SHOTS = [
  { z: 9.5, y: 0.2, orbit: 0.0 },   // cloud — wide
  { z: 7.0, y: 0.1, orbit: 0.35 },  // crystal — move in
  { z: 8.5, y: 1.4, orbit: -0.3 },  // orbit — rise above the bands
  { z: 11.0, y: 0.0, orbit: 0.15 }, // grid — pull back to read the lattice
  { z: 6.2, y: 0.2, orbit: 0.0 },   // core — close on the finale
];

function sample(p: number) {
  const span = SHOTS.length - 1;
  const x = THREE.MathUtils.clamp(p, 0, 1) * span;
  const i = Math.min(Math.floor(x), span - 1);
  const t = x - i;
  const a = SHOTS[i];
  const b = SHOTS[i + 1];
  return {
    z: THREE.MathUtils.lerp(a.z, b.z, t),
    y: THREE.MathUtils.lerp(a.y, b.y, t),
    orbit: THREE.MathUtils.lerp(a.orbit, b.orbit, t),
  };
}

/**
 * Moves the camera through the story and adds a small pointer parallax, so
 * the scene feels responsive to the cursor and not only to scroll.
 */
export default function CameraRig({
  progress,
  reduceMotion,
}: {
  progress: MotionValue<number>;
  reduceMotion: boolean;
}) {
  const { camera, size } = useThree();
  const raw = usePointer();
  const pointer = useRef({ x: 0, y: 0 });

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const shot = sample(progress.get());

    const px = reduceMotion ? 0 : raw.current.x;
    const py = reduceMotion ? 0 : raw.current.y;
    pointer.current.x = damp(pointer.current.x, px, 3, dt);
    pointer.current.y = damp(pointer.current.y, py, 3, dt);

    // Narrow screens get less parallax — there is no cursor on a phone and
    // the copy sits closer to the centre.
    const strength = size.width < 768 ? 0.25 : 1;

    const targetX = Math.sin(shot.orbit) * shot.z + pointer.current.x * 0.7 * strength;
    const targetZ = Math.cos(shot.orbit) * shot.z;
    const targetY = shot.y + pointer.current.y * 0.4 * strength;

    camera.position.x = damp(camera.position.x, targetX, 3.5, dt);
    camera.position.y = damp(camera.position.y, targetY, 3.5, dt);
    camera.position.z = damp(camera.position.z, targetZ, 3.5, dt);
    camera.lookAt(0, 0, 0);
  });

  return null;
}
