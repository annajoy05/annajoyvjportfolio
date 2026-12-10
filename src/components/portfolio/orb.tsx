import { Environment, Lightformer, MeshDistortMaterial } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import { MathUtils, type Group, type Mesh } from "three";

// Three.js needs literal colours; these mirror --primary and --violet in src/styles.css.
const PRIMARY = "#2fa8ee";
const ACCENT = "#5fd3df";

function Scene({ pointer }: { pointer: { x: number; y: number } }) {
  const group = useRef<Group>(null);
  const blob = useRef<Mesh>(null);
  const ring = useRef<Mesh>(null);
  const ring2 = useRef<Mesh>(null);

  useFrame((_, delta) => {
    const g = group.current;
    if (g) {
      g.rotation.y = MathUtils.lerp(g.rotation.y, pointer.x * 0.7, 0.04);
      g.rotation.x = MathUtils.lerp(g.rotation.x, pointer.y * 0.45, 0.04);
      g.position.x = MathUtils.lerp(g.position.x, pointer.x * 0.25, 0.04);
      g.position.y = MathUtils.lerp(g.position.y, -pointer.y * 0.2, 0.04);
    }
    if (blob.current) blob.current.rotation.y += delta * 0.18;
    if (ring.current) ring.current.rotation.z += delta * 0.25;
    if (ring2.current) ring2.current.rotation.z -= delta * 0.16;
  });

  return (
    <group ref={group}>
      <mesh ref={blob}>
        <sphereGeometry args={[1.45, 128, 128]} />
        <MeshDistortMaterial
          color="#d6dee6"
          metalness={1}
          roughness={0.07}
          distort={0.42}
          speed={1.7}
          envMapIntensity={1.25}
        />
      </mesh>
      <mesh ref={ring} rotation={[1.25, 0.25, 0]}>
        <torusGeometry args={[2.25, 0.008, 16, 200]} />
        <meshBasicMaterial color={PRIMARY} />
      </mesh>
      <mesh ref={ring2} rotation={[1.9, -0.5, 0]}>
        <torusGeometry args={[2.6, 0.005, 16, 200]} />
        <meshBasicMaterial color={ACCENT} transparent opacity={0.7} />
      </mesh>
      <Environment resolution={256}>
        <color attach="background" args={["#0c1622"]} />
        <Lightformer form="rect" intensity={0.9} color="#b4c8d8" position={[0, 0, 8]} scale={[14, 10, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={1.6} color={ACCENT} position={[-8, 3, -2]} scale={[8, 10, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={1.6} color={PRIMARY} position={[8, -3, -2]} scale={[8, 6, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={7} color={PRIMARY} position={[4, 3, 2]} scale={[5, 3, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={6} color={ACCENT} position={[-5, -1, 1]} scale={[4, 6, 1]} target={[0, 0, 0]} />
        <Lightformer form="ring" intensity={4} color="#ffffff" position={[0, 5, -3]} scale={4} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={2} color="#ffffff" position={[0, -4, 3]} scale={[8, 1, 1]} target={[0, 0, 0]} />
        <Lightformer form="circle" intensity={3} color={ACCENT} position={[2, -2, -5]} scale={3} target={[0, 0, 0]} />
      </Environment>
    </group>
  );
}

/** Liquid chrome orb that leans toward the pointer. Renders only while on screen. */
export default function Orb() {
  const wrap = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 }).current;
  const [running, setRunning] = useState(true);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([entry]) => {
      setRunning(!reduced && (entry?.isIntersecting ?? true));
    });
    io.observe(el);
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [pointer]);

  return (
    <div ref={wrap} className="size-full">
      <Canvas
        dpr={[1, 1.75]}
        frameloop={running ? "always" : "demand"}
        camera={{ position: [0, 0, 7.2], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ pointerEvents: "none" }}
      >
        <Scene pointer={pointer} />
      </Canvas>
    </div>
  );
}
