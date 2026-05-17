'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, GradientTexture } from '@react-three/drei';
import * as THREE from 'three';

function AnimatedBlob() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const { clock, mouse } = state;
    meshRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.3) * 0.5;
    meshRef.current.rotation.y = Math.cos(clock.getElapsedTime() * 0.2) * 0.5;
    meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, mouse.x * 2, 0.05);
    meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, mouse.y * 2, 0.05);
  });

  return (
    <Float speed={4} rotationIntensity={1} floatIntensity={1.5}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[2.8, 64, 64]} />
        <MeshDistortMaterial
          distort={0.3}
          speed={3}
          roughness={0.05}
          metalness={0.1}
          opacity={0.15}
          transparent
        >
          <GradientTexture
            stops={[0, 0.5, 1]}
            colors={['#ff4d4d', '#ffffff', '#ff4d4d']} // Vibrant Red to White
            size={1024}
          />
        </MeshDistortMaterial>
      </mesh>
    </Float>
  );
}

export default function HeroCanvas() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={0.8} color="#ff4d4d" />
        <AnimatedBlob />
      </Canvas>
    </div>
  );
}
