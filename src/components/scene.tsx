"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useRef, Component, ReactNode } from "react";
import type { Mesh } from "three";
function Knot() {
  const ref = useRef<Mesh>(null);
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.12;
      ref.current.rotation.x +=
        (state.pointer.y * 0.15 - ref.current.rotation.x) * 0.02;
    }
  });
  return (
    <Float speed={0.6} floatIntensity={0.2}>
      <mesh ref={ref}>
        <torusKnotGeometry args={[1.5, 0.43, 160, 24]} />
        <meshStandardMaterial
          color="#222222"
          metalness={0.85}
          roughness={0.24}
        />
      </mesh>
    </Float>
  );
}
class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
export default function Scene({ active }: { active: boolean }) {
  return (
    <Boundary>
      <Canvas
        frameloop={active ? "always" : "never"}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6.8] }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", () => {
            gl.domElement.style.display = "none";
          });
        }}
      >
        <ambientLight intensity={1} />
        <pointLight position={[3, 3, 3]} color="#ffffff" intensity={60} />
        <pointLight position={[-4, -1, 2]} color="#c51c29" intensity={45} />
        <directionalLight position={[0, 4, 3]} intensity={3} />
        <Knot />
      </Canvas>
    </Boundary>
  );
}
