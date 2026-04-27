"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Text, RoundedBox } from "@react-three/drei";
import { useRef, useEffect, useState } from "react";
import * as THREE from "three";
import { color as token } from "@/lib/tokens";

const GOLD = new THREE.Color(token.gold);
const GOLD_GLOW = new THREE.Color(token.goldGlow);
const VIOLET = new THREE.Color(token.violet);
const INK = new THREE.Color(token.inkSecondary);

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

/* -------------------------------------------------------------------------- */
/*  Scene A — Embed: floating <script> tag docking into a site wireframe       */
/* -------------------------------------------------------------------------- */

function ScriptTag() {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime;
    ref.current.rotation.y = Math.sin(t * 0.4) * 0.25;
    ref.current.position.y = Math.sin(t * 0.7) * 0.08;
  });
  return (
    <group ref={ref} position={[0, 0.2, 0]}>
      <RoundedBox args={[1.8, 0.5, 0.08]} radius={0.06} smoothness={4}>
        <meshStandardMaterial color={new THREE.Color("#1a1a2e")} roughness={0.3} metalness={0.6} />
      </RoundedBox>
      <Text
        position={[0, 0, 0.06]}
        fontSize={0.13}
        font={undefined}
        color={token.gold}
        anchorX="center"
        anchorY="middle"
        maxWidth={1.6}
      >
        {`<script src="sophia.js">`}
      </Text>
    </group>
  );
}

function SiteWireframe() {
  return (
    <group position={[0, -0.6, -0.2]} scale={0.9}>
      {/* Browser chrome */}
      <RoundedBox args={[2.2, 1.5, 0.06]} radius={0.08} smoothness={4} position={[0, 0, 0]}>
        <meshStandardMaterial color={new THREE.Color("#0d0d12")} roughness={0.5} metalness={0.3} transparent opacity={0.9} />
      </RoundedBox>
      {/* URL bar */}
      <RoundedBox args={[1.6, 0.14, 0.07]} radius={0.03} smoothness={4} position={[0, 0.6, 0.04]}>
        <meshStandardMaterial color={new THREE.Color("#1c1c28")} roughness={0.5} />
      </RoundedBox>
      {/* Content lines */}
      {[-0.1, 0.1, 0.3].map((y, i) => (
        <RoundedBox key={i} args={[1.4 - i * 0.2, 0.07, 0.07]} radius={0.02} smoothness={2} position={[0, y, 0.04]}>
          <meshStandardMaterial color={INK} transparent opacity={0.25} />
        </RoundedBox>
      ))}
      {/* Gold dot in corner — the Sophia chatbot */}
      <mesh position={[0.82, -0.54, 0.1]}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshStandardMaterial color={GOLD} emissive={GOLD_GLOW} emissiveIntensity={0.8} roughness={0.1} metalness={0.9} />
      </mesh>
      {/* Outer border */}
      <lineSegments position={[0, 0, 0.04]}>
        <edgesGeometry args={[new THREE.BoxGeometry(2.2, 1.5, 0.001)]} />
        <lineBasicMaterial color={GOLD} transparent opacity={0.15} />
      </lineSegments>
    </group>
  );
}

export function EmbedScene() {
  const reduced = useReducedMotion();
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 3.2], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
      frameloop={reduced ? "never" : "always"}
    >
      <ambientLight intensity={0.2} />
      <directionalLight position={[3, 3, 4]} intensity={1.1} color={GOLD_GLOW} />
      <pointLight position={[-2, -1, 2]} intensity={0.5} color={VIOLET} />
      <Float speed={0.9} floatIntensity={0.4} rotationIntensity={0.15}>
        <ScriptTag />
      </Float>
      <SiteWireframe />
    </Canvas>
  );
}

/* -------------------------------------------------------------------------- */
/*  Scene B — Train: paper planes flying into a mini Sophia orb               */
/* -------------------------------------------------------------------------- */

function PaperPlane({ idx }: { idx: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const phase = (idx / 3) * Math.PI * 2;
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime * 0.5 + phase;
    const r = 1.2;
    ref.current.position.x = Math.cos(t) * r;
    ref.current.position.y = Math.sin(t * 1.3) * 0.4;
    ref.current.position.z = Math.sin(t) * r * 0.5;
    ref.current.rotation.y = -t + Math.PI / 2;
    ref.current.scale.setScalar(0.8 + 0.2 * Math.sin(t * 2));
  });
  return (
    <mesh ref={ref}>
      <coneGeometry args={[0.1, 0.28, 3]} />
      <meshStandardMaterial color={INK} roughness={0.6} metalness={0.2} transparent opacity={0.8} />
    </mesh>
  );
}

function MiniOrb() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.elapsedTime * 0.4;
  });
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[0.32, 3]} />
      <meshStandardMaterial
        color={GOLD}
        emissive={GOLD_GLOW}
        emissiveIntensity={1.2}
        roughness={0.1}
        metalness={0.95}
        toneMapped={false}
      />
    </mesh>
  );
}

export function TrainScene() {
  const reduced = useReducedMotion();
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 3], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
      frameloop={reduced ? "never" : "always"}
    >
      <ambientLight intensity={0.15} />
      <directionalLight position={[2, 3, 4]} intensity={1} color={GOLD_GLOW} />
      <pointLight position={[-2, -2, 2]} intensity={0.4} color={VIOLET} />
      {[0, 1, 2].map((i) => (
        <PaperPlane key={i} idx={i} />
      ))}
      <Float speed={1.2} floatIntensity={0.5}>
        <MiniOrb />
      </Float>
    </Canvas>
  );
}

/* -------------------------------------------------------------------------- */
/*  Scene C — Earn: coins flowing out of orb into a vault                      */
/* -------------------------------------------------------------------------- */

function Coin({ idx, total }: { idx: number; total: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const phase = (idx / total) * Math.PI * 2;
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = (clock.elapsedTime * 0.6 + phase) % (Math.PI * 2);
    const progress = t / (Math.PI * 2);
    const r = 0.7 + progress * 0.5;
    ref.current.position.x = Math.cos(phase + t * 0.5) * r;
    ref.current.position.y = -0.3 + progress * 0.4;
    ref.current.position.z = Math.sin(phase + t * 0.5) * r * 0.6;
    ref.current.rotation.x = clock.elapsedTime * 2 + idx;
    const s = 1 - progress * 0.3;
    ref.current.scale.setScalar(s);
  });
  return (
    <mesh ref={ref}>
      <cylinderGeometry args={[0.1, 0.1, 0.025, 16]} />
      <meshStandardMaterial
        color={GOLD}
        emissive={GOLD_GLOW}
        emissiveIntensity={0.4}
        roughness={0.15}
        metalness={0.95}
      />
    </mesh>
  );
}

function Vault() {
  return (
    <group position={[0.9, -0.6, 0]} scale={0.75}>
      {/* Box */}
      <RoundedBox args={[0.9, 0.8, 0.55]} radius={0.06} smoothness={4}>
        <meshStandardMaterial color={new THREE.Color("#1a1a20")} roughness={0.3} metalness={0.7} />
      </RoundedBox>
      {/* Door ring */}
      <mesh position={[0, 0, 0.32]}>
        <torusGeometry args={[0.22, 0.03, 12, 32]} />
        <meshStandardMaterial color={GOLD} roughness={0.1} metalness={0.95} />
      </mesh>
      {/* Dial */}
      <mesh position={[0, 0, 0.34]}>
        <circleGeometry args={[0.12, 16]} />
        <meshStandardMaterial color={GOLD_GLOW} roughness={0.1} metalness={0.95} emissive={GOLD_GLOW} emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
}

export function EarnScene() {
  const reduced = useReducedMotion();
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 3.4], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
      frameloop={reduced ? "never" : "always"}
    >
      <ambientLight intensity={0.2} />
      <directionalLight position={[2, 4, 4]} intensity={1.1} color={GOLD_GLOW} />
      <pointLight position={[-3, -2, 2]} intensity={0.4} color={VIOLET} />
      <Float speed={1.0} floatIntensity={0.35} position={[-0.7, 0.3, 0]}>
        <MiniOrb />
      </Float>
      {Array.from({ length: 5 }, (_, i) => (
        <Coin key={i} idx={i} total={5} />
      ))}
      <Vault />
    </Canvas>
  );
}
