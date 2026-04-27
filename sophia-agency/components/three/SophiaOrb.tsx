"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  Environment,
  Sparkles,
} from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { Suspense, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { color as token } from "@/lib/tokens";

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduced;
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return isMobile;
}

/**
 * SophiaOrb — hero 3D centerpiece.
 *
 * Three nested shells:
 *   1. Inner emissive gold core (slow breath via useFrame)
 *   2. Mid translucent distorted glass shell (MeshDistortMaterial)
 *   3. Outer wireframe icosahedron (counter-rotating)
 *
 * Plus orbiting sparkles, mouse parallax, environment HDR for refraction,
 * and bloom postprocessing on the emissive core.
 *
 * Mounted via dynamic(import, { ssr: false }) from the parent.
 */

const GOLD = new THREE.Color(token.gold);
const GOLD_GLOW = new THREE.Color(token.goldGlow);
const VIOLET = new THREE.Color(token.violet);

function InnerCore() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime;
    const s = 0.95 + Math.sin(t * 0.7) * 0.05;
    ref.current.scale.setScalar(s);
    ref.current.rotation.y = t * 0.15;
  });
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[0.7, 4]} />
      <meshStandardMaterial
        color={GOLD}
        emissive={GOLD_GLOW}
        emissiveIntensity={1.4}
        roughness={0.18}
        metalness={0.95}
        toneMapped={false}
      />
    </mesh>
  );
}

function MidShell() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock, pointer }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime;
    ref.current.rotation.x = t * 0.08 + pointer.y * 0.2;
    ref.current.rotation.y = -t * 0.12 + pointer.x * 0.25;
  });
  return (
    <mesh ref={ref} scale={1.3}>
      <icosahedronGeometry args={[1, 6]} />
      <MeshDistortMaterial
        color={VIOLET}
        attach="material"
        distort={0.32}
        speed={1.2}
        roughness={0.05}
        metalness={0.4}
        transparent
        opacity={0.55}
        transmission={0.6}
        thickness={0.8}
      />
    </mesh>
  );
}

function WireShell() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime;
    ref.current.rotation.x = -t * 0.05;
    ref.current.rotation.y = t * 0.07;
    ref.current.rotation.z = t * 0.03;
  });
  return (
    <mesh ref={ref} scale={1.85}>
      <icosahedronGeometry args={[1, 1]} />
      <meshBasicMaterial
        color={GOLD}
        wireframe
        transparent
        opacity={0.18}
        toneMapped={false}
      />
    </mesh>
  );
}

function OrbitParticles({ count = 800 }: { count?: number }) {
  return (
    <Sparkles
      count={count}
      scale={[6, 6, 6]}
      size={2.2}
      speed={0.35}
      noise={0.6}
      opacity={0.7}
      color={token.goldGlow}
    />
  );
}

function ParallaxRig({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  const target = useRef({ x: 0, y: 0 });

  useFrame(({ pointer }, dt) => {
    if (!group.current) return;
    target.current.x = pointer.x * 0.35;
    target.current.y = pointer.y * 0.2;
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      -target.current.y * 0.6,
      4,
      dt,
    );
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      target.current.x * 0.8,
      4,
      dt,
    );
    // Subtle breath translate
    void viewport;
  });

  return <group ref={group}>{children}</group>;
}

function StaticFallback() {
  // Pure CSS bloom — used when reduced-motion is requested.
  return (
    <div
      aria-hidden
      className="absolute inset-0 grid place-items-center pointer-events-none"
    >
      <div className="relative h-[55%] aspect-square">
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gold via-gold-glow to-violet/40 blur-2xl opacity-60" />
        <div className="absolute inset-[12%] rounded-full bg-gradient-to-tr from-gold-glow to-gold opacity-90" />
        <div className="absolute inset-[28%] rounded-full bg-gold-glow shadow-[0_0_120px_40px_rgba(232,201,119,0.45)]" />
      </div>
    </div>
  );
}

export function SophiaOrb() {
  const reduced = useReducedMotion();
  const mobile = useIsMobile();

  if (reduced) return <StaticFallback />;

  const particleCount = mobile ? 200 : 650;

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.4], fov: 38 }}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
        alpha: true,
      }}
      style={{ background: "transparent" }}
      frameloop="always"
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.15} />
        <directionalLight
          position={[5, 4, 6]}
          intensity={1.1}
          color={GOLD_GLOW}
        />
        <directionalLight
          position={[-4, -2, -3]}
          intensity={0.4}
          color={VIOLET}
        />
        <pointLight position={[0, 0, 2]} intensity={0.9} color={GOLD_GLOW} />

        <Environment preset="night" />

        <Float speed={1.1} rotationIntensity={0.3} floatIntensity={0.6}>
          <ParallaxRig>
            <InnerCore />
            <MidShell />
            <WireShell />
          </ParallaxRig>
        </Float>

        <OrbitParticles count={particleCount} />

        <EffectComposer enableNormalPass={false}>
          <Bloom
            intensity={1.1}
            luminanceThreshold={0.2}
            luminanceSmoothing={0.6}
            mipmapBlur
            radius={0.85}
          />
        </EffectComposer>
      </Suspense>
    </Canvas>
  );
}
