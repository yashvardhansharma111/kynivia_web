import * as THREE from 'three';

/**
 * Particle budget. The render loop interpolates every particle on the CPU
 * each frame, so phones get a smaller field rather than a dropped frame rate.
 */
export const PARTICLE_COUNT = (() => {
  if (typeof window === 'undefined') return 1400;
  const w = window.innerWidth;
  if (w < 640) return 500;
  if (w < 1024) return 900;
  return 1400;
})();

/** Deterministic PRNG so the formation is identical on every load. */
function makeRandom(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0x100000000;
  };
}

type Builder = (rand: () => number, i: number, n: number) => [number, number, number];

/** Loose cloud — the "before", nothing organised yet. */
const cloud: Builder = (rand) => {
  const r = 5 + rand() * 5;
  const th = rand() * Math.PI * 2;
  const ph = Math.acos(2 * rand() - 1);
  return [r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph) * 0.8, r * Math.sin(ph) * Math.sin(th)];
};

/** Octahedron surface — the crystal taking shape. */
const crystal: Builder = (rand) => {
  // Sample |x|+|y|+|z| = 1, then stretch into the gem's proportions
  let x = rand() * 2 - 1;
  let y = rand() * 2 - 1;
  let z = rand() * 2 - 1;
  const sum = Math.abs(x) + Math.abs(y) + Math.abs(z) || 1;
  x /= sum;
  y /= sum;
  z /= sum;
  const jitter = 0.985 + rand() * 0.03;
  return [x * 1.5 * jitter, y * 3.1 * jitter, z * 1.5 * jitter];
};

/** Orbital bands — the system learning and circling. */
const orbit: Builder = (rand, i) => {
  const band = i % 3;
  const r = 3.2 + band * 1.15;
  const a = rand() * Math.PI * 2;
  const tilt = (band - 1) * 0.42;
  const wob = (rand() - 0.5) * 0.3;
  const x = Math.cos(a) * r;
  const z = Math.sin(a) * r;
  return [x, Math.sin(a) * Math.sin(tilt) * r * 0.5 + wob, z * Math.cos(tilt)];
};

/** Grid lattice — the structured plan. */
const grid: Builder = (rand, i, n) => {
  const perSide = Math.ceil(Math.sqrt(n));
  const gx = i % perSide;
  const gy = Math.floor(i / perSide);
  const span = 13;
  return [
    (gx / (perSide - 1) - 0.5) * span,
    (gy / (perSide - 1) - 0.5) * span * 0.62,
    (rand() - 0.5) * 1.6,
  ];
};

/** Tight sphere — everything converged at the finish. */
const core: Builder = (rand) => {
  const r = 2.4 + rand() * 0.5;
  const th = rand() * Math.PI * 2;
  const ph = Math.acos(2 * rand() - 1);
  return [r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph), r * Math.sin(ph) * Math.sin(th)];
};

/** Shape keyframes, in the order the story moves through them. */
const BUILDERS: Builder[] = [cloud, crystal, orbit, grid, core];

export const SHAPE_COUNT = BUILDERS.length;

/**
 * Pre-baked position buffers, one per shape. Built once at module load so
 * the render loop only ever interpolates between two existing arrays.
 */
export const SHAPES: Float32Array[] = BUILDERS.map((build, shapeIndex) => {
  // Each shape gets its own seed, but the same seed every reload.
  const rand = makeRandom(1337 + shapeIndex * 7919);
  const arr = new Float32Array(PARTICLE_COUNT * 3);
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const [x, y, z] = build(rand, i, PARTICLE_COUNT);
    arr[i * 3] = x;
    arr[i * 3 + 1] = y;
    arr[i * 3 + 2] = z;
  }
  return arr;
});

/** Maps 0-1 scroll onto the shape list, returning the pair to blend. */
export function shapeBlend(p: number) {
  const span = SHAPE_COUNT - 1;
  const x = THREE.MathUtils.clamp(p, 0, 1) * span;
  const from = Math.min(Math.floor(x), span - 1);
  const t = x - from;
  // Smoothstep keeps each formation legible before it melts into the next
  return { from, to: from + 1, t: t * t * (3 - 2 * t) };
}
