import { Float, Html, OrbitControls, RoundedBox, Sparkles, Text } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { Suspense, useRef } from 'react';
import * as THREE from 'three';
import { useReducedMotion, useWebGLSupport } from '../../hooks/useReducedMotion';
import { WebGLErrorBoundary } from '../common/WebGLErrorBoundary';

function FloatingLaptop({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      state.pointer.x * 0.35 + Math.sin(t * 0.45) * 0.15 - 0.25,
      0.06
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -state.pointer.y * 0.18 + 0.12,
      0.06
    );
  });

  return (
    <Float speed={reducedMotion ? 0 : 2.1} rotationIntensity={0.25} floatIntensity={0.55}>
      <group ref={groupRef} position={[0, -0.15, 0]}>
        {/* Laptop Base */}
        <RoundedBox args={[2.5, 0.11, 1.7]} radius={0.04} smoothness={4} position={[0, -0.55, 0.15]}>
          <meshStandardMaterial color="#181822" metalness={0.85} roughness={0.22} />
        </RoundedBox>

        {/* Keyboard Deck */}
        <mesh position={[0, -0.49, 0.08]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.15, 0.95]} />
          <meshStandardMaterial color="#0d0d13" metalness={0.4} roughness={0.6} />
        </mesh>

        {/* Trackpad */}
        <mesh position={[0, -0.488, 0.72]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.72, 0.42]} />
          <meshStandardMaterial color="#232332" metalness={0.6} roughness={0.3} />
        </mesh>

        {/* Laptop Lid / Screen */}
        <group position={[0, -0.5, -0.68]} rotation={[-0.22, 0, 0]}>
          <RoundedBox args={[2.5, 1.62, 0.08]} radius={0.04} smoothness={4} position={[0, 0.81, 0]}>
            <meshStandardMaterial color="#151520" metalness={0.85} roughness={0.25} />
          </RoundedBox>

          {/* Glowing Display */}
          <mesh position={[0, 0.81, 0.045]}>
            <planeGeometry args={[2.3, 1.42]} />
            <meshStandardMaterial
              color="#0a0a10"
              emissive="#1a0d08"
              emissiveIntensity={0.9}
              roughness={0.2}
            />
          </mesh>

          {/* Code Lines on Screen */}
          {[
            { y: 1.25, w: 1.1, x: -0.42, c: '#ff6b2b' },
            { y: 1.07, w: 1.5, x: -0.18, c: '#38bdf8' },
            { y: 0.89, w: 0.95, x: -0.35, c: '#e2e8f0' },
            { y: 0.71, w: 1.35, x: -0.12, c: '#ff8f59' },
            { y: 0.53, w: 0.8, x: -0.48, c: '#a78bfa' },
            { y: 0.35, w: 1.2, x: -0.25, c: '#ff6b2b' },
          ].map((line, idx) => (
            <mesh key={idx} position={[line.x, line.y, 0.05]}>
              <planeGeometry args={[line.w, 0.065]} />
              <meshBasicMaterial color={line.c} />
            </mesh>
          ))}
        </group>
      </group>
    </Float>
  );
}

function OrbitingTechNodes({ reducedMotion }: { reducedMotion: boolean }) {
  const orbitRef = useRef<THREE.Group>(null);
  const torusRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    if (orbitRef.current) orbitRef.current.rotation.y += delta * 0.35;
    if (torusRef.current) {
      torusRef.current.rotation.x += delta * 0.4;
      torusRef.current.rotation.y += delta * 0.55;
    }
  });

  return (
    <>
      {/* Rotating Wireframe Core */}
      <mesh ref={torusRef} position={[1.95, 1.15, -0.7]}>
        <icosahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial
          color="#ff6b2b"
          emissive="#ff6b2b"
          emissiveIntensity={0.65}
          wireframe
        />
      </mesh>

      {/* Secondary Rotating Torus */}
      <Float speed={reducedMotion ? 0 : 1.8} floatIntensity={0.5}>
        <mesh position={[-1.9, -0.75, -0.6]} rotation={[0.5, 0.4, 0]}>
          <torusGeometry args={[0.34, 0.1, 16, 40]} />
          <meshStandardMaterial
            color="#ff8f59"
            metalness={0.8}
            roughness={0.2}
            emissive="#ff6b2b"
            emissiveIntensity={0.3}
          />
        </mesh>
      </Float>

      {/* Orbiting Coding Symbols & Tech Badges */}
      <group ref={orbitRef}>
        <Float speed={reducedMotion ? 0 : 2.5} floatIntensity={0.4}>
          <Text
            position={[-1.85, 1.25, 0.35]}
            fontSize={0.34}
            color="#ff6b2b"
            anchorX="center"
            anchorY="middle"
          >
            {'</>'}
          </Text>
        </Float>

        <Float speed={reducedMotion ? 0 : 2.2} floatIntensity={0.45}>
          <Text
            position={[1.85, -0.65, 0.55]}
            fontSize={0.3}
            color="#f8fafc"
            anchorX="center"
            anchorY="middle"
          >
            {'{ AI }'}
          </Text>
        </Float>

        <Float speed={reducedMotion ? 0 : 2.4} floatIntensity={0.35}>
          <Text
            position={[0.1, 1.75, -0.3]}
            fontSize={0.26}
            color="#ff8f59"
            anchorX="center"
            anchorY="middle"
          >
            {'=>'}
          </Text>
        </Float>

        {/* Floating HTML Tech Pills in 3D Space */}
        <Html position={[-1.7, 0.2, 0.9]} center distanceFactor={6}>
          <div className="pointer-events-none select-none rounded-lg border border-[#ff6b2b]/40 bg-[#0d0d14]/85 px-2.5 py-1 font-mono text-[11px] font-semibold text-orange-300 shadow-[0_0_20px_rgba(255,107,43,0.28)] backdrop-blur-md">
            React · TS
          </div>
        </Html>

        <Html position={[1.75, 0.35, 0.7]} center distanceFactor={6}>
          <div className="pointer-events-none select-none rounded-lg border border-white/15 bg-[#0d0d14]/85 px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-200 shadow-lg backdrop-blur-md">
            GenAI · Agents
          </div>
        </Html>
      </group>
    </>
  );
}

function Hero3DFallback() {
  return (
    <div className="relative flex h-[360px] w-full items-center justify-center rounded-3xl border border-white/10 bg-[#0c0c12]/80 p-8 sm:h-[440px]">
      <div className="absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_50%_40%,rgba(255,107,43,0.18),transparent_70%)]" />
      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="mb-5 flex h-24 w-36 flex-col justify-center gap-2 rounded-xl border border-[#ff6b2b]/40 bg-[#12121b] p-3 shadow-[0_0_40px_rgba(255,107,43,0.2)]">
          <div className="h-2 w-16 rounded bg-[#ff6b2b]" />
          <div className="h-2 w-24 rounded bg-sky-400/80" />
          <div className="h-2 w-20 rounded bg-slate-400/60" />
          <div className="h-2 w-14 rounded bg-orange-300/80" />
        </div>
        <div className="flex flex-wrap justify-center gap-2 font-mono text-xs">
          <span className="rounded-lg border border-[#ff6b2b]/30 bg-[#ff6b2b]/10 px-3 py-1 text-orange-300">
            &lt;/&gt; React &amp; TS
          </span>
          <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-slate-300">
            Node · MongoDB
          </span>
          <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-slate-300">
            GenAI Agents
          </span>
        </div>
      </div>
    </div>
  );
}

export function HeroWorkspace3D() {
  const reducedMotion = useReducedMotion();
  const webglSupported = useWebGLSupport();

  if (!webglSupported) {
    return <Hero3DFallback />;
  }

  return (
    <div className="relative h-[380px] w-full sm:h-[460px] lg:h-[520px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff6b2b]/20 blur-[90px]"
      />
      <WebGLErrorBoundary fallback={<Hero3DFallback />}>
        <Canvas
          camera={{ position: [0, 0.5, 5.4], fov: 42 }}
          dpr={[1, 1.75]}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.7} />
            <directionalLight position={[5, 6, 5]} intensity={1.4} color="#ffffff" />
            <pointLight position={[-4, 2, 3]} intensity={2.2} color="#ff6b2b" />
            <pointLight position={[3, -2, 2]} intensity={1.1} color="#38bdf8" />

            <FloatingLaptop reducedMotion={reducedMotion} />
            <OrbitingTechNodes reducedMotion={reducedMotion} />

            {!reducedMotion && (
              <Sparkles
                count={45}
                scale={6}
                size={2}
                speed={0.4}
                opacity={0.65}
                color="#ff8f59"
              />
            )}

            <OrbitControls
              enableZoom={false}
              enablePan={false}
              maxPolarAngle={Math.PI / 1.75}
              minPolarAngle={Math.PI / 3}
              autoRotate={!reducedMotion}
              autoRotateSpeed={0.6}
            />
          </Suspense>
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
