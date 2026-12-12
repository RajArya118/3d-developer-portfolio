import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { useReducedMotion, useWebGLSupport } from '../../hooks/useReducedMotion';
import { WebGLErrorBoundary } from '../common/WebGLErrorBoundary';
import { ParticleField } from './ParticleField';

export function AmbientBackground3D() {
  const reducedMotion = useReducedMotion();
  const webglSupported = useWebGLSupport();

  if (!webglSupported) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-65"
    >
      <WebGLErrorBoundary fallback={null}>
        <Canvas
          camera={{ position: [0, 0, 8], fov: 50 }}
          dpr={[1, 1.5]}
          gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
        >
          <Suspense fallback={null}>
            <ParticleField count={320} reducedMotion={reducedMotion} />
          </Suspense>
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
