'use client';

import { useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function ParticleField() {
  const ref = useRef<THREE.Points>(null);
  const { mouse } = useThree();

  const count = 2000;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3]     = (Math.random() - 0.5) * 20;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
  }

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.05;
    ref.current.rotation.x += delta * 0.02;
    ref.current.position.x += (mouse.x * 0.5 - ref.current.position.x) * 0.02;
    ref.current.position.y += (mouse.y * 0.3 - ref.current.position.y) * 0.02;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#7c3aed"
        size={0.04}
        sizeAttenuation
        depthWrite={false}
        opacity={0.6}
      />
    </Points>
  );
}

function FloatingGeometry({ position, shape, color }: {
  position: [number, number, number];
  shape: 'box' | 'torus' | 'octahedron' | 'cone';
  color: string;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const { mouse } = useThree();
  const initialPos = useRef(position);
  const time = useRef(Math.random() * Math.PI * 2);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    time.current += delta * 0.5;
    meshRef.current.rotation.x += delta * 0.3;
    meshRef.current.rotation.y += delta * 0.2;
    meshRef.current.position.y = initialPos.current[1] + Math.sin(time.current) * 0.3;
    meshRef.current.position.x += (initialPos.current[0] + mouse.x * 0.5 - meshRef.current.position.x) * 0.02;
  });

  const geometry = () => {
    switch (shape) {
      case 'box': return <boxGeometry args={[0.4, 0.4, 0.4]} />;
      case 'torus': return <torusGeometry args={[0.25, 0.1, 16, 32]} />;
      case 'octahedron': return <octahedronGeometry args={[0.35]} />;
      case 'cone': return <coneGeometry args={[0.25, 0.5, 8]} />;
    }
  };

  return (
    <mesh ref={meshRef} position={position}>
      {geometry()}
      <meshStandardMaterial
        color={color}
        wireframe={Math.random() > 0.5}
        transparent
        opacity={0.6}
        emissive={color}
        emissiveIntensity={0.3}
      />
    </mesh>
  );
}

export default function HeroCanvas() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        gl={{ antialias: false, alpha: true }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[5, 5, 5]} intensity={1} color="#7c3aed" />
        <pointLight position={[-5, -5, 5]} intensity={0.5} color="#06b6d4" />

        <ParticleField />

        <FloatingGeometry position={[-3, 1.5, -1]} shape="octahedron" color="#7c3aed" />
        <FloatingGeometry position={[3, -1, -1]} shape="torus" color="#2563eb" />
        <FloatingGeometry position={[2, 2, -2]} shape="box" color="#a855f7" />
        <FloatingGeometry position={[-2.5, -2, -1.5]} shape="cone" color="#06b6d4" />
        <FloatingGeometry position={[0, -2.5, -2]} shape="octahedron" color="#7c3aed" />
        <FloatingGeometry position={[-1, 3, -3]} shape="torus" color="#a855f7" />
      </Canvas>
    </div>
  );
}
