import { OrbitControls } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Activity, BrainCircuit, Layers3, Workflow } from "lucide-react";
import { createElement, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const cards = [
  { title: "Automation", label: "Smart workflows", Icon: Workflow, position: [-2.4, 1.35, 0] },
  { title: "Analytics", label: "Live intelligence", Icon: Activity, position: [2.45, 1.15, 0] },
  { title: "Intelligence", label: "AI-powered decisions", Icon: BrainCircuit, position: [-2.55, -1.35, 0] },
  { title: "Connected", label: "Digital ecosystems", Icon: Layers3, position: [2.55, -1.25, 0] },
];

function DataPulse({ from, to, index, paused }) {
  const ref = useRef();
  const progress = useRef(index / 18);
  useFrame((_, delta) => {
    if (!ref.current || paused) return;
    progress.current = (progress.current + delta * (0.16 + (index % 3) * 0.035)) % 1;
    ref.current.position.lerpVectors(from, to, progress.current);
  });
  return <mesh ref={ref} position={from}><sphereGeometry args={[0.028, 8, 8]} /><meshBasicMaterial color="#ffffff" /></mesh>;
}

function NeuralGlobe({ paused }) {
  const group = useRef();
  const tilt = useRef({ x: 0, y: 0 });
  const nodes = useMemo(() => Array.from({ length: 32 }, (_, index) => {
    const phi = Math.acos(-1 + (2 * index) / 32);
    const theta = Math.sqrt(32 * Math.PI) * phi;
    return new THREE.Vector3(1.02 * Math.cos(theta) * Math.sin(phi), 1.02 * Math.cos(phi), 1.02 * Math.sin(theta) * Math.sin(phi));
  }), []);
  const lines = useMemo(() => nodes.slice(0, 18).map((point, index) => [point, nodes[(index * 7 + 5) % nodes.length]]), [nodes]);
  useEffect(() => {
    const onMove = (event) => { tilt.current = { x: (event.clientY / window.innerHeight - 0.5) * 0.14, y: (event.clientX / window.innerWidth - 0.5) * 0.18 }; };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  useFrame((_, delta) => {
    if (!group.current) return;
    if (!paused) group.current.rotation.y += delta * 0.035;
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, tilt.current.x, 0.035);
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, tilt.current.y, 0.035);
  });
  return <group ref={group} rotation={[0.12, -0.35, -0.1]} scale={1.2}>
    <mesh><sphereGeometry args={[1, 64, 48]} /><meshPhysicalMaterial color="#1049c6" roughness={0.34} metalness={0.2} emissive="#07359f" emissiveIntensity={0.75} transparent opacity={0.98} clearcoat={0.55} clearcoatRoughness={0.28} /></mesh>
    <mesh scale={1.035}><sphereGeometry args={[1, 48, 36]} /><meshBasicMaterial color="#c9fbff" transparent opacity={0.12} side={THREE.BackSide} /></mesh>
    <mesh scale={0.98}><sphereGeometry args={[1, 32, 24]} /><meshBasicMaterial color="#22d3ee" transparent opacity={0.11} wireframe /></mesh>
    {lines.map(([from, to], index) => <group key={index}><line><bufferGeometry attach="geometry" setFromPoints={[from, to]} /><lineBasicMaterial attach="material" color={index % 3 === 0 ? "#b8fbff" : "#22d3ee"} transparent opacity={0.8} /></line><DataPulse from={from} to={to} index={index} paused={paused} /></group>)}
    {nodes.map((point, index) => <mesh key={index} position={point}><sphereGeometry args={[index % 4 === 0 ? 0.042 : 0.021, 10, 10]} /><meshBasicMaterial color={index % 4 === 0 ? "#f0feff" : "#67e8f9" } /></mesh>)}
  </group>;
}

function OrbitalRings({ paused }) {
  const ringRefs = [useRef(), useRef(), useRef()];
  const particles = useMemo(() => [0, 1, 2, 3, 4, 5], []);
  const rings = [{ rotation: [0.3, 0.15, 0.1], scale: [1.08, 0.46, 1] }, { rotation: [1.12, 0.15, -0.45], scale: [1.1, 0.5, 1] }, { rotation: [0.1, 0.85, 1.1], scale: [1.12, 0.4, 1] }];
  useFrame((_, delta) => { if (paused) return; ringRefs[0].current.rotation.z += delta * 0.24; ringRefs[1].current.rotation.x -= delta * 0.16; ringRefs[2].current.rotation.y += delta * 0.12; });
  return <group>{rings.map((ring, index) => <group key={index} ref={ringRefs[index]} rotation={ring.rotation} scale={ring.scale}><mesh><torusGeometry args={[1.72, 0.008, 8, 112]} /><meshBasicMaterial color={index === 1 ? "#67e8f9" : "#3b82f6"} transparent opacity={0.86} /></mesh>{particles.slice(index, index + 2).map((particle) => <mesh key={particle} position={[Math.cos(particle * 3.14) * 1.72, Math.sin(particle * 3.14) * 1.72, 0]}><sphereGeometry args={[0.042, 10, 10]} /><meshBasicMaterial color="#d9feff" /></mesh>)}</group>)}</group>;
}
function Scene({ paused }) { return <><ambientLight intensity={1.2} /><pointLight position={[2, 3, 4]} intensity={7} color="#d9f8ff" /><pointLight position={[-3, -1, 2]} intensity={3} color="#2563eb" /><NeuralGlobe paused={paused} /><OrbitalRings paused={paused} /></>; }

export default function AIGlobeScene({ paused }) {
  const [visible, setVisible] = useState(true); const sceneRef = useRef();
  useEffect(() => { const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.05 }); if (sceneRef.current) observer.observe(sceneRef.current); return () => observer.disconnect(); }, []);
  useEffect(() => { const onVisibility = () => setVisible(!document.hidden); document.addEventListener("visibilitychange", onVisibility); return () => document.removeEventListener("visibilitychange", onVisibility); }, []);
  return <div className="th-canvas-wrap" ref={sceneRef}>
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6.2], fov: 42 }} frameloop={visible ? "always" : "never"} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}><Scene paused={paused} /><OrbitControls enableZoom={false} enablePan={false} enableRotate={false} /></Canvas>
    <div className="th-ai-label"><span>✦</span> ARTIFICIAL INTELLIGENCE</div>
    <div className="th-card-overlay" aria-label="AI capability indicators">
      <svg className="th-card-connections" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M50 50 C39 42 25 30 13 21" /><path d="M50 50 C61 42 75 30 87 21" /><path d="M50 50 C39 58 25 70 13 79" /><path d="M50 50 C61 58 75 70 87 79" />
        <circle className="th-connection-pulse pulse-a" r="1.1" /><circle className="th-connection-pulse pulse-b" r="1.1" /><circle className="th-connection-pulse pulse-c" r="1.1" /><circle className="th-connection-pulse pulse-d" r="1.1" />
      </svg>
      {cards.map(({ title, label, Icon }, index) => <div className={`th-tech-card th-card-${index + 1}`} key={title}><div className="th-tech-icon">{createElement(Icon, { size: 17 })}</div><div><strong>{title}</strong><small>{label}</small></div></div>)}
    </div>
  </div>;
}
