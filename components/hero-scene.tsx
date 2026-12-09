"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, Sparkles } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

type Pointer = { current: { x: number; y: number } };

function createSparkleGeometry() {
  const outer = 1.5;
  const control = outer * 0.14;
  const shape = new THREE.Shape();
  const point = (index: number) => {
    const angle = (index * Math.PI) / 2;
    return [Math.cos(angle) * outer, Math.sin(angle) * outer] as const;
  };

  const [sx, sy] = point(0);
  shape.moveTo(sx, sy);
  for (let i = 1; i <= 4; i += 1) {
    const angle = (i * Math.PI) / 2 - Math.PI / 4;
    const [px, py] = point(i % 4);
    shape.quadraticCurveTo(Math.cos(angle) * control, Math.sin(angle) * control, px, py);
  }

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.36,
    bevelEnabled: true,
    bevelThickness: 0.075,
    bevelSize: 0.075,
    bevelSegments: 6,
    curveSegments: 56,
  });
  geometry.center();
  return geometry;
}

function OrbitRing({
  radius,
  tilt,
  color,
  opacity,
  speed,
  bead = false,
}: {
  radius: number;
  tilt: [number, number, number];
  color: string;
  opacity: number;
  speed: number;
  bead?: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const beadRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (group.current) {
      group.current.rotation.z = Math.sin(clock.elapsedTime * 0.12 * speed) * 0.08;
    }
    if (beadRef.current) {
      const t = clock.elapsedTime * speed * 0.42;
      beadRef.current.position.set(Math.cos(t) * radius, Math.sin(t) * radius, 0);
    }
  });

  return (
    <group ref={group} rotation={tilt}>
      <mesh>
        <torusGeometry args={[radius, 0.0055, 8, 200]} />
        <meshBasicMaterial color={color} transparent opacity={opacity} />
      </mesh>
      {bead ? (
        <mesh ref={beadRef}>
          <sphereGeometry args={[0.032, 16, 16]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.7} toneMapped={false} />
        </mesh>
      ) : null}
    </group>
  );
}

function Core({ pointer }: { pointer: Pointer }) {
  const spin = useRef<THREE.Group>(null);
  const tilt = useRef<THREE.Group>(null);
  const cage = useRef<THREE.Mesh>(null);
  const geometry = useMemo(() => createSparkleGeometry(), []);
  const { viewport } = useThree();
  const scale = Math.min(1, Math.max(0.68, viewport.width / 8.2));

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (spin.current) {
      spin.current.rotation.y = Math.sin(t * 0.24) * 0.55;
      spin.current.position.y = Math.sin(t * 0.55) * 0.09;
    }
    if (tilt.current) {
      tilt.current.rotation.x = THREE.MathUtils.lerp(tilt.current.rotation.x, 0.1 + pointer.current.y * 0.24, 0.045);
      tilt.current.rotation.y = THREE.MathUtils.lerp(tilt.current.rotation.y, pointer.current.x * 0.34, 0.045);
    }
    if (cage.current) {
      cage.current.rotation.y = t * 0.05;
      cage.current.rotation.x = t * 0.02;
    }
  });

  return (
    <group scale={scale} position={[0, -0.12, 0]}>
      <mesh ref={cage}>
        <icosahedronGeometry args={[2.85, 1]} />
        <meshBasicMaterial color="#5b0f18" wireframe transparent opacity={0.07} />
      </mesh>

      <group ref={tilt}>
        <group ref={spin}>
          <mesh geometry={geometry} castShadow={false}>
            <meshPhysicalMaterial
              color="#6a1420"
              metalness={0.82}
              roughness={0.26}
              clearcoat={1}
              clearcoatRoughness={0.22}
              envMapIntensity={1.35}
              emissive="#1f0408"
              emissiveIntensity={0.4}
            />
          </mesh>

          <mesh geometry={geometry} scale={0.38} position={[-1.32, -1.02, -0.85]} rotation={[0.5, 0.35, 0.85]}>
            <meshPhysicalMaterial
              color="#f8f1e7"
              metalness={0.35}
              roughness={0.32}
              clearcoat={1}
              clearcoatRoughness={0.3}
              envMapIntensity={1.1}
            />
          </mesh>

          <mesh geometry={geometry} scale={0.2} position={[1.5, 1.12, -0.5]} rotation={[0.2, 0.9, 0.4]}>
            <meshPhysicalMaterial
              color="#d9c3a8"
              metalness={0.6}
              roughness={0.3}
              clearcoat={1}
            />
          </mesh>

          <OrbitRing radius={2.05} tilt={[Math.PI / 2.32, 0.12, 0.22]} color="#f8f1e7" opacity={0.55} speed={1} bead />
          <OrbitRing radius={2.5} tilt={[Math.PI / 1.75, -0.3, -0.2]} color="#f8f1e7" opacity={0.26} speed={0.7} />
          <OrbitRing radius={2.3} tilt={[Math.PI / 2.05, 0.55, 0.9]} color="#c9a2a6" opacity={0.28} speed={1.25} bead />
        </group>
      </group>
    </group>
  );
}

function Scene({ pointer }: { pointer: Pointer }) {
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 5, 4]} intensity={2.1} color="#fff2df" />
      <directionalLight position={[-5, -2, 3]} intensity={0.9} color="#cf8f8f" />
      <pointLight position={[-3, 1, 4]} intensity={4} color="#5b0f18" distance={9} />

      <Suspense fallback={null}>
        <Core pointer={pointer} />
        <Sparkles count={64} scale={[8, 5.6, 4]} size={2.1} speed={0.28} opacity={0.55} color="#fdf6ec" />
        <Sparkles count={26} scale={[6.4, 4.4, 3]} size={3.4} speed={0.18} opacity={0.4} color="#8e2a36" />
        <Environment resolution={256} frames={1}>
          <Lightformer intensity={2.4} position={[0, 4, -6]} scale={[10, 4, 1]} color="#fff3e2" />
          <Lightformer intensity={3} position={[-5, 1, 2]} scale={[4, 8, 1]} rotation-y={Math.PI / 2} color="#ffffff" />
          <Lightformer intensity={2.2} position={[5, 1, 3]} scale={[4, 6, 1]} rotation-y={-Math.PI / 2} color="#ffd9c9" />
          <Lightformer intensity={1.1} position={[0, -4, 1]} scale={[8, 2, 1]} rotation-x={Math.PI / 2} color="#5b0f18" />
        </Environment>
      </Suspense>
    </>
  );
}

function StaticCore() {
  return (
    <div className="relative flex h-full w-full items-center justify-center" aria-hidden>
      <div className="absolute h-[78%] w-[78%] max-w-[420px] rounded-full orb-glow" />
      <div className="absolute h-[52%] w-[52%] max-w-[300px] rounded-[50%] border border-wine/15 [transform:rotate(-16deg)_scaleY(0.4)]" />
      <div className="absolute h-[62%] w-[62%] max-w-[350px] rounded-[50%] border border-wine/10 [transform:rotate(24deg)_scaleY(0.42)]" />
      <Image
        src="/brand/mark-burgundy.png"
        alt=""
        width={324}
        height={388}
        className="relative w-[26%] max-w-[150px] drop-shadow-[0_30px_60px_rgba(91,15,24,0.35)]"
      />
    </div>
  );
}

export function HeroScene({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [inView, setInView] = useState(true);
  const wrap = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      setWebgl(Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl")));
    } catch {
      setWebgl(false);
    }
  }, []);

  useEffect(() => {
    const onPointer = (event: PointerEvent) => {
      pointer.current = {
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: -((event.clientY / window.innerHeight) * 2 - 1),
      };
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => window.removeEventListener("pointermove", onPointer);
  }, []);

  useEffect(() => {
    const node = wrap.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: "120px 0px",
      threshold: 0,
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrap} className={className}>
      {webgl === null ? <div className="h-full w-full orb-glow opacity-60" aria-hidden /> : null}
      {webgl && !reduce ? (
        <Canvas
          frameloop={inView ? "always" : "never"}
          dpr={[1, 1.75]}
          gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
          camera={{ position: [0, 0, 6.6], fov: 34 }}
          aria-hidden
        >
          <Scene pointer={pointer} />
        </Canvas>
      ) : null}
      {webgl === false || reduce ? <StaticCore /> : null}
    </div>
  );
}
