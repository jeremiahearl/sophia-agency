"use client";

import { useFrame, Canvas } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { Suspense, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { color as token } from "@/lib/tokens";

/* -------------------------------------------------------------------------- */
/*  Module constants — deterministic, render-pure                              */
/* -------------------------------------------------------------------------- */

const GOLD = new THREE.Color(token.gold);
const GOLD_GLOW = new THREE.Color(token.goldGlow);
const VIOLET = new THREE.Color(token.violet);

const NODE_COUNT = 14;
const NODE_RADIUS = 2.7;

/** Fibonacci-sphere distribution — deterministic, computed at module load. */
const NODES: [number, number, number][] = (() => {
  const pts: [number, number, number][] = [];
  const phi = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < NODE_COUNT; i++) {
    const y = 1 - (i / (NODE_COUNT - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = phi * i;
    pts.push([
      Math.cos(theta) * r * NODE_RADIUS,
      y * NODE_RADIUS,
      Math.sin(theta) * r * NODE_RADIUS,
    ]);
  }
  return pts;
})();

/** Camera keyframes — 4 phases of choreography. */
const KEY_POS: [number, number, number][] = [
  [0, 0, 3.6],     // 0 — close-up on Sophia
  [0, 0, 9.2],     // 1 — pulled back, constellation visible
  [4.4, 2.6, 7.6], // 2 — angled, network from above
  [0, 0.4, 6.6],   // 3 — settled hero shot
];
const KEY_FOV = [40, 46, 48, 42];

const clamp = (v: number, min: number, max: number) =>
  v < min ? min : v > max ? max : v;
const smooth = (t: number) => t * t * (3 - 2 * t);

/* -------------------------------------------------------------------------- */
/*  Camera rig                                                                  */
/* -------------------------------------------------------------------------- */

function CameraRig({ progressRef }: { progressRef: RefObject<number> }) {
  const target = useMemo(() => new THREE.Vector3(), []);

  useFrame((state) => {
    const cam = state.camera as THREE.PerspectiveCamera;
    const p = clamp(progressRef.current, 0, 1);
    const segCount = KEY_POS.length - 1; // 3
    const seg = Math.min(segCount - 1, Math.floor(p * segCount));
    const local = smooth(p * segCount - seg);

    const a = KEY_POS[seg]!;
    const b = KEY_POS[seg + 1]!;
    target.set(
      a[0] + (b[0] - a[0]) * local,
      a[1] + (b[1] - a[1]) * local,
      a[2] + (b[2] - a[2]) * local,
    );
    cam.position.lerp(target, 0.15);
    cam.lookAt(0, 0, 0);

    if (cam.isPerspectiveCamera) {
      const fov = KEY_FOV[seg]! + (KEY_FOV[seg + 1]! - KEY_FOV[seg]!) * local;
      if (Math.abs(cam.fov - fov) > 0.02) {
        cam.fov = fov;
        cam.updateProjectionMatrix();
      }
    }
  });
  return null;
}

/* -------------------------------------------------------------------------- */
/*  Sophia core — center, always visible                                        */
/* -------------------------------------------------------------------------- */

function SophiaCore({ progressRef }: { progressRef: RefObject<number> }) {
  const ref = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.MeshStandardMaterial>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime;
    const p = progressRef.current;
    const breath = 0.95 + Math.sin(t * 0.7) * 0.05;
    const grow = 0.85 + p * 0.18;
    ref.current.scale.setScalar(breath * grow);
    ref.current.rotation.y = t * 0.18;
    ref.current.rotation.x = t * 0.07;
    if (matRef.current) {
      // Slight emissive lift through phase 3
      matRef.current.emissiveIntensity = 1.4 + clamp((p - 0.65) * 1.5, 0, 0.8);
    }
  });

  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[0.62, 4]} />
      <meshStandardMaterial
        ref={matRef}
        color={GOLD}
        emissive={GOLD_GLOW}
        emissiveIntensity={1.4}
        roughness={0.2}
        metalness={0.95}
        toneMapped={false}
      />
    </mesh>
  );
}

/* -------------------------------------------------------------------------- */
/*  Site nodes — emerge in phase 0→1, pulse in phase 3                          */
/* -------------------------------------------------------------------------- */

function SiteNode({
  pos,
  index,
  progressRef,
}: {
  pos: [number, number, number];
  index: number;
  progressRef: RefObject<number>;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.MeshStandardMaterial>(null);
  const phase = (index / NODE_COUNT) * Math.PI * 2;

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime;
    const p = progressRef.current;

    // Staggered emergence between progress 0.10 and 0.45
    const threshold = 0.10 + (index / NODE_COUNT) * 0.30;
    const emerge = clamp((p - threshold) * 6, 0, 1);
    const wobble = 0.92 + Math.sin(t * 1.3 + phase) * 0.08;
    ref.current.scale.setScalar(emerge * wobble);

    // Gentle drift around the resting position
    ref.current.position.set(
      pos[0] + Math.sin(t * 0.25 + phase) * 0.06,
      pos[1] + Math.cos(t * 0.22 + phase) * 0.06,
      pos[2] + Math.sin(t * 0.18 + phase * 1.4) * 0.06,
    );
    ref.current.rotation.y = t * 0.12 + phase;

    if (matRef.current) {
      // Pulse emissive in phase 3 (data flowing)
      const pulsePhase = clamp((p - 0.65) * 3, 0, 1);
      const beat = 0.5 + pulsePhase * (0.6 + Math.sin(t * 2.2 + phase) * 0.45);
      matRef.current.emissiveIntensity = beat;
    }
  });

  return (
    <mesh ref={ref} position={pos} scale={0}>
      <icosahedronGeometry args={[0.16, 2]} />
      <meshStandardMaterial
        ref={matRef}
        color={GOLD_GLOW}
        emissive={GOLD}
        emissiveIntensity={0.4}
        roughness={0.18}
        metalness={0.9}
        toneMapped={false}
      />
    </mesh>
  );
}

/* -------------------------------------------------------------------------- */
/*  Connection web — single LineSegments mesh, opacity-driven by progress       */
/* -------------------------------------------------------------------------- */

function ConnectionWeb({ progressRef }: { progressRef: RefObject<number> }) {
  const matRef = useRef<THREE.LineBasicMaterial>(null);

  const geometry = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    const positions = new Float32Array(NODE_COUNT * 6);
    NODES.forEach((pos, i) => {
      positions.set([0, 0, 0, pos[0], pos[1], pos[2]], i * 6);
    });
    geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geom;
  }, []);

  useFrame(() => {
    if (!matRef.current) return;
    const p = progressRef.current;
    // Web emerges between progress 0.42 and 0.7, peaks at 0.35 opacity
    matRef.current.opacity = clamp((p - 0.42) * 3.5, 0, 0.35);
  });

  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial
        ref={matRef}
        color={GOLD}
        transparent
        opacity={0}
        toneMapped={false}
      />
    </lineSegments>
  );
}

/* -------------------------------------------------------------------------- */
/*  Inner scene — assembled inside <Canvas>                                     */
/* -------------------------------------------------------------------------- */

function SceneContents({ progressRef }: { progressRef: RefObject<number> }) {
  return (
    <Suspense fallback={null}>
      <ambientLight intensity={0.18} />
      <directionalLight position={[5, 4, 6]} intensity={1.0} color={GOLD_GLOW} />
      <directionalLight position={[-4, -2, -3]} intensity={0.4} color={VIOLET} />
      <pointLight position={[0, 0, 1.5]} intensity={0.9} color={GOLD_GLOW} />

      <CameraRig progressRef={progressRef} />
      <SophiaCore progressRef={progressRef} />
      <ConnectionWeb progressRef={progressRef} />
      {NODES.map((pos, i) => (
        <SiteNode key={i} pos={pos} index={i} progressRef={progressRef} />
      ))}

      <Sparkles
        count={300}
        scale={[10, 10, 10]}
        size={1.8}
        speed={0.3}
        noise={0.5}
        opacity={0.55}
        color={token.goldGlow}
      />

      <EffectComposer enableNormalPass={false}>
        <Bloom
          intensity={1.2}
          luminanceThreshold={0.18}
          luminanceSmoothing={0.6}
          mipmapBlur
          radius={0.85}
        />
      </EffectComposer>
    </Suspense>
  );
}

/* -------------------------------------------------------------------------- */
/*  Top-level Canvas wrapper                                                    */
/* -------------------------------------------------------------------------- */

export function ConstellationScene({
  progressRef,
}: {
  progressRef: RefObject<number>;
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 3.6], fov: 40 }}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
        alpha: true,
      }}
      style={{ background: "transparent" }}
      frameloop="always"
    >
      <SceneContents progressRef={progressRef} />
    </Canvas>
  );
}
