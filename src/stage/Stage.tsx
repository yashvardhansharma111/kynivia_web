import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import Particles from './Particles';
import Core from './Core';
import CameraRig from './CameraRig';
import { useStoryScroll } from '../scroll/ScrollContext';
import { useAccessibility } from '../context/AccessibilityContext';

/**
 * The single WebGL layer for the whole site.
 *
 * It is fixed behind every section rather than mounted per-section, so the
 * scene is one continuous transformation from the first scroll to the last —
 * and there is only ever one render loop and one WebGL context.
 */
export default function Stage() {
  const { progress } = useStoryScroll();
  const { reduceMotion } = useAccessibility();

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.2, 9.5], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.35} />
        <pointLight position={[5, 6, 5]} intensity={60} color="#00D4FF" distance={28} />
        <pointLight position={[-6, -3, -4]} intensity={30} color="#2A6CF5" distance={26} />

        <CameraRig progress={progress} reduceMotion={reduceMotion} />
        <Particles progress={progress} reduceMotion={reduceMotion} />
        <Core progress={progress} reduceMotion={reduceMotion} />

        <Environment preset="night" />
      </Canvas>
    </div>
  );
}
