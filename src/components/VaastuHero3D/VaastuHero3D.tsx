import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';

export interface VaastuHero3DProps {
  eyebrow?: string;
  headline?: string;
  subheadline?: string;
  primaryCtaLabel?: string;
  secondaryCtaLabel?: string;
  onPrimaryCtaClick?: () => void;
  onSecondaryCtaClick?: () => void;
}

/**
 * Custom shader material for calm, meditative water with subtle concentric
 * directional ripples and cursor-driven disturbance.
 */
function TranquilWater({
  mouseRef,
  reducedMotion,
}: {
  mouseRef: React.MutableRefObject<THREE.Vector2>;
  reducedMotion: boolean;
}) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uDeepColor: { value: new THREE.Color('#0c1715') }, // Deep dark green-slate
      uShallowColor: { value: new THREE.Color('#1d332d') }, // Warm dark jade
      uHighlightColor: { value: new THREE.Color('#c8a97e') }, // Warm muted brass
    }),
    []
  );

  const vertexShader = /* glsl */ `
    uniform float uTime;
    uniform vec2 uMouse;
    varying vec2 vUv;
    varying float vElevation;

    void main() {
      vUv = uv;
      vec4 modelPosition = modelMatrix * vec4(position, 1.0);

      float distCenter = length(modelPosition.xz);
      float baseWave = sin(distCenter * 3.2 - uTime * 1.1) * 0.045;
      float crossWave = cos(modelPosition.x * 1.8 + uTime * 0.7) * sin(modelPosition.z * 1.8 - uTime * 0.6) * 0.025;

      vec2 mouseWorld = vec2(uMouse.x * 4.5, -uMouse.y * 4.5);
      float distMouse = length(modelPosition.xz - mouseWorld);
      float mouseRipple = sin(distMouse * 6.0 - uTime * 3.0) * exp(-distMouse * 0.85) * 0.06;

      float elevation = baseWave + crossWave + mouseRipple;
      modelPosition.y += elevation;
      vElevation = elevation;

      gl_Position = projectionMatrix * viewMatrix * modelPosition;
    }
  `;

  const fragmentShader = /* glsl */ `
    uniform vec3 uDeepColor;
    uniform vec3 uShallowColor;
    uniform vec3 uHighlightColor;
    varying vec2 vUv;
    varying float vElevation;

    void main() {
      float distFromCenter = length(vUv - 0.5) * 2.0;
      float radialFade = smoothstep(1.0, 0.15, distFromCenter);

      float crest = smoothstep(-0.04, 0.07, vElevation);
      vec3 baseMix = mix(uDeepColor, uShallowColor, crest);
      vec3 finalColor = mix(baseMix, uHighlightColor, pow(crest, 4.0) * 0.28);

      // Soft horizon vignette fade into background
      finalColor = mix(uDeepColor, finalColor, radialFade);

      gl_FragColor = vec4(finalColor, 1.0);
    }
  `;

  useFrame((_, delta) => {
    if (!materialRef.current) return;
    if (!reducedMotion) {
      materialRef.current.uniforms.uTime.value += Math.min(delta, 0.05);
    }
    materialRef.current.uniforms.uMouse.value.lerp(mouseRef.current, 0.06);
  });

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.45, 0]}>
      <planeGeometry args={[22, 22, 128, 128]} />
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
      />
    </mesh>
  );
}

/**
 * Procedural 3D Vaastu Yantra & Brass Directional Compass Rings hovering above water.
 * Zero external GLB assets required.
 */
function VaastuMandalaSculpture({
  mouseRef,
  reducedMotion,
  engaged,
}: {
  mouseRef: React.MutableRefObject<THREE.Vector2>;
  reducedMotion: boolean;
  engaged: boolean;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const middleRingRef = useRef<THREE.Mesh>(null);
  const innerSquareRef = useRef<THREE.Group>(null);
  const coreOrbRef = useRef<THREE.Mesh>(null);

  const brassMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#c9a66b',
        metalness: 0.78,
        roughness: 0.28,
      }),
    []
  );

  const darkBronzeMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#5a4632',
        metalness: 0.65,
        roughness: 0.38,
      }),
    []
  );

  // 8 cardinal & intercardinal Vaastu direction markers
  const directionMarkers = useMemo(() => {
    return Array.from({ length: 8 }, (_, i) => {
      const angle = (i * Math.PI) / 4;
      const radius = 2.05;
      return {
        key: i,
        x: Math.cos(angle) * radius,
        z: Math.sin(angle) * radius,
        rotationY: -angle,
        isCardinal: i % 2 === 0,
      };
    });
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (!reducedMotion) {
      if (outerRingRef.current) {
        outerRingRef.current.rotation.z += dt * 0.08;
      }
      if (middleRingRef.current) {
        middleRingRef.current.rotation.z -= dt * 0.14;
      }
      if (innerSquareRef.current) {
        innerSquareRef.current.rotation.y += dt * 0.12;
        innerSquareRef.current.position.y = Math.sin(t * 1.2) * 0.06;
      }
      if (coreOrbRef.current) {
        const pulse = 1 + Math.sin(t * 2.0) * 0.05;
        coreOrbRef.current.scale.setScalar(engaged ? pulse * 1.18 : pulse);
      }
    }

    if (rootRef.current) {
      const targetRotX = 0.34 + mouseRef.current.y * 0.12;
      const targetRotZ = -mouseRef.current.x * 0.12;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        0.05
      );
      rootRef.current.rotation.z = THREE.MathUtils.lerp(
        rootRef.current.rotation.z,
        targetRotZ,
        0.05
      );
    }
  });

  return (
    <group ref={rootRef} position={[0, 0.35, -0.3]} rotation={[0.34, 0, 0]}>
      {/* Outer Brass Horizon Ring */}
      <mesh
        ref={outerRingRef}
        rotation={[Math.PI / 2, 0, 0]}
        material={brassMaterial}
      >
        <torusGeometry args={[2.15, 0.022, 24, 128]} />
      </mesh>

      {/* Secondary Dark Bronze Ring */}
      <mesh
        ref={middleRingRef}
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0.04, 0]}
        material={darkBronzeMaterial}
      >
        <torusGeometry args={[1.68, 0.016, 20, 96]} />
      </mesh>

      {/* 8 Vaastu Directional Markers (N, NE, E, SE, S, SW, W, NW) */}
      {directionMarkers.map((m) => (
        <mesh
          key={m.key}
          position={[m.x, 0.02, m.z]}
          rotation={[0, m.rotationY, 0]}
          material={brassMaterial}
        >
          <octahedronGeometry args={[m.isCardinal ? 0.065 : 0.04, 0]} />
        </mesh>
      ))}

      {/* Sacred Vastu Purusha Mandala Nested Squares */}
      <group ref={innerSquareRef} position={[0, 0.08, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={brassMaterial}>
          <ringGeometry args={[1.05, 1.09, 4]} />
        </mesh>
        <mesh
          rotation={[Math.PI / 2, 0, Math.PI / 4]}
          position={[0, 0.02, 0]}
          material={brassMaterial}
        >
          <ringGeometry args={[1.05, 1.09, 4]} />
        </mesh>
      </group>

      {/* Brahmasthan (Sacred Center) Luminous Core */}
      <mesh ref={coreOrbRef} position={[0, 0.14, 0]}>
        <sphereGeometry args={[0.16, 32, 32]} />
        <meshStandardMaterial
          color="#f4dfb6"
          emissive="#d9a75c"
          emissiveIntensity={engaged ? 2.2 : 1.35}
          roughness={0.15}
        />
      </mesh>

      {/* Subtle Golden Halo */}
      <pointLight
        position={[0, 0.45, 0]}
        intensity={engaged ? 3.2 : 2.0}
        distance={7}
        color="#e6be7a"
      />
    </group>
  );
}

export const VaastuHero3D: React.FC<VaastuHero3DProps> = ({
  eyebrow = 'SWAMIMAI VAASTU · THANE & MUMBAI',
  headline = 'Harmonize the spaces you live and build in.',
  subheadline = 'Authentic, non-demolition Vaastu consultations rooted in directional alignment, spatial balance, and serene modern living.',
  primaryCtaLabel = 'Book a Consultation',
  secondaryCtaLabel = 'Explore Vaastu Services',
  onPrimaryCtaClick,
  onSecondaryCtaClick,
}) => {
  const mouseRef = useRef(new THREE.Vector2(0, 0));
  const [engaged, setEngaged] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    const handleChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    mouseRef.current.set(x, y);
  };

  return (
    <section
      onPointerMove={handlePointerMove}
      aria-label="Swamimai Vaastu Hero"
      className="relative min-h-[92vh] w-full overflow-hidden bg-[#0c1715] text-[#f5efe6] select-none"
    >
      {/* Interactive 3D Canvas Background */}
      <div className="absolute inset-0 z-0">
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 1.9, 5.2], fov: 38 }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
        >
          <color attach="background" args={['#0c1715']} />
          <fog attach="fog" args={['#0c1715', 5.5, 14]} />

          <ambientLight intensity={0.55} color="#e7dcc8" />
          <directionalLight
            position={[3.5, 5, 2.5]}
            intensity={1.6}
            color="#f7dfb9"
          />
          <directionalLight
            position={[-4, 2, -3]}
            intensity={0.5}
            color="#6b9e8e"
          />

          <VaastuMandalaSculpture
            mouseRef={mouseRef}
            reducedMotion={reducedMotion}
            engaged={engaged}
          />
          <TranquilWater
            mouseRef={mouseRef}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      </div>

      {/* Subtle Radial Vignette for Text Legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-[#0c1715]/75 via-[#0c1715]/25 to-[#0c1715]/90"
      />

      {/* Minimalist Editorial Overlay */}
      <div className="relative z-20 mx-auto flex min-h-[92vh] max-w-5xl flex-col items-center justify-between px-6 py-16 text-center md:py-20">
        {/* Top Eyebrow */}
        <div className="inline-flex items-center gap-2.5 rounded-full border border-[#c9a66b]/25 bg-[#12221f]/60 px-4 py-1.5 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#d9a75c]" />
          <span className="text-[11px] font-medium tracking-[0.22em] text-[#e2cfa9] uppercase">
            {eyebrow}
          </span>
        </div>

        {/* Center-Bottom Editorial Copy & Actions */}
        <div className="mt-auto max-w-2xl space-y-6 pt-44 md:pt-52">
          <h1 className="font-serif text-4xl leading-[1.15] font-normal tracking-tight text-[#f7f1e7] sm:text-5xl md:text-6xl">
            {headline}
          </h1>

          <p className="mx-auto max-w-xl text-base leading-relaxed text-[#c9c2b5] sm:text-lg">
            {subheadline}
          </p>

          <div className="flex flex-col items-center justify-center gap-3.5 pt-2 sm:flex-row">
            <button
              type="button"
              onMouseEnter={() => setEngaged(true)}
              onMouseLeave={() => setEngaged(false)}
              onClick={onPrimaryCtaClick}
              className="w-full rounded-full bg-[#c9a66b] px-7 py-3.5 text-sm font-medium tracking-wide text-[#0c1715] transition-all duration-300 hover:bg-[#dec089] focus:outline-none focus:ring-2 focus:ring-[#c9a66b] focus:ring-offset-2 focus:ring-offset-[#0c1715] sm:w-auto"
            >
              {primaryCtaLabel}
            </button>

            <button
              type="button"
              onClick={onSecondaryCtaClick}
              className="w-full rounded-full border border-[#f5efe6]/20 bg-[#12221f]/50 px-7 py-3.5 text-sm font-medium tracking-wide text-[#f5efe6] backdrop-blur-md transition-all duration-300 hover:border-[#c9a66b]/60 hover:bg-[#192f2b]/70 focus:outline-none focus:ring-2 focus:ring-[#c9a66b] focus:ring-offset-2 focus:ring-offset-[#0c1715] sm:w-auto"
            >
              {secondaryCtaLabel}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VaastuHero3D;
