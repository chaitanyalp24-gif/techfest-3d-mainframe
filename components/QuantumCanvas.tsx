'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import { useApp } from '@/context/AppContext';
import * as THREE from 'three';

function InteractiveCore() {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const secondaryRingRef = useRef<THREE.Mesh>(null);
  const { themePreset, activeSection } = useApp();
  
  // Track speeds based on section
  const speedRef = useRef(1);
  const targetSpeedRef = useRef(1);

  useFrame((state, delta) => {
    // Determine target speed based on active section
    switch (activeSection) {
      case 'mainframe':
        targetSpeedRef.current = 2.6; // High calculation simulation speed
        break;
      case 'events':
        targetSpeedRef.current = 1.6; // Dynamic combat speed
        break;
      case 'workshops':
        targetSpeedRef.current = 0.5; // Deliberate educational orbit
        break;
      default:
        targetSpeedRef.current = 1.0;
    }

    // Interpolate current speed smoothly
    speedRef.current += (targetSpeedRef.current - speedRef.current) * 0.05;

    // Standard core rotation with subtle pointer sways
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.25 * speedRef.current;
      meshRef.current.rotation.y += delta * 0.35 * speedRef.current;
      
      // Interpolate rotation towards pointer position
      meshRef.current.rotation.y += (state.pointer.x * 0.4 - meshRef.current.rotation.y) * 0.06;
      meshRef.current.rotation.x += (-state.pointer.y * 0.4 - meshRef.current.rotation.x) * 0.06;
    }

    // Inverse ring orbits
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.15 * speedRef.current;
      ringRef.current.rotation.x += (state.pointer.y * 0.2 - ringRef.current.rotation.x) * 0.06;
      ringRef.current.rotation.y += (state.pointer.x * 0.2 - ringRef.current.rotation.y) * 0.06;
    }

    if (secondaryRingRef.current) {
      secondaryRingRef.current.rotation.z += delta * 0.08 * speedRef.current;
      secondaryRingRef.current.rotation.x -= (state.pointer.y * 0.35 - secondaryRingRef.current.rotation.x) * 0.06;
      secondaryRingRef.current.rotation.y -= (state.pointer.x * 0.35 - secondaryRingRef.current.rotation.y) * 0.06;
    }
  });

  return (
    <group>
      {/* Central Quantum Torus Knot */}
      <mesh ref={meshRef}>
        <torusKnotGeometry args={[1.1, 0.36, 120, 16]} />
        <meshStandardMaterial
          color={themePreset.hex}
          roughness={0.12}
          metalness={0.95}
          wireframe
          emissive={themePreset.hex}
          emissiveIntensity={0.65}
        />
      </mesh>

      {/* Orbiting Quantum Flat Ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.5, 0.04, 16, 100]} />
        <meshStandardMaterial
          color="#ffffff"
          roughness={0.1}
          metalness={1.0}
          emissive={themePreset.hex}
          emissiveIntensity={0.25}
        />
      </mesh>

      {/* Secondary Outer Concentric Ring */}
      <mesh ref={secondaryRingRef} rotation={[Math.PI / 4, Math.PI / 4, 0]}>
        <torusGeometry args={[3.2, 0.02, 12, 80]} />
        <meshStandardMaterial
          color={themePreset.hex}
          roughness={0.2}
          metalness={0.9}
          wireframe
          transparent
          opacity={0.4}
        />
      </mesh>

      {/* Fixed Ambient Orbital Matrix Boundary */}
      <mesh rotation={[Math.PI / 6, 0, Math.PI / 3]}>
        <torusGeometry args={[4.2, 0.01, 8, 80]} />
        <meshBasicMaterial
          color={themePreset.hex}
          transparent
          opacity={0.1}
          wireframe
        />
      </mesh>
    </group>
  );
}

export default function QuantumCanvas() {
  const [mounted, setMounted] = useState(false);
  const { themePreset } = useApp();

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  if (!mounted) {
    // Quiet fallback for server-rendered page states
    return (
      <div className="fixed inset-0 -z-20 w-screen h-screen bg-[#010103]" />
    );
  }

  return (
    <div className="fixed inset-0 -z-20 w-screen h-screen overflow-hidden bg-[#010103]">
      <Canvas
        camera={{ position: [0, 0, 6.5], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
      >
        {/* Multi-angle ambient system illumination */}
        <ambientLight intensity={0.45} />
        <directionalLight position={[5, 5, 5]} intensity={1.8} color={themePreset.hex} />
        <pointLight position={[-5, -5, -3]} intensity={1.0} color="#ffffff" />
        
        {/* Core point light creating a glowing volume highlight */}
        <pointLight position={[0, 0, 0]} intensity={2.5} distance={6} color={themePreset.hex} />

        {/* WebGL Quantum Meshes */}
        <InteractiveCore />

        {/* Ambient interstellar database node field */}
        <Stars 
          radius={120} 
          depth={60} 
          count={2400} 
          factor={5.5} 
          saturation={0} 
          fade 
          speed={1.2} 
        />
      </Canvas>

      {/* Cyberpunk ambient atmosphere filtration shades */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#020205] via-transparent to-[#020205]/40 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_15%,rgba(1,1,3,0.92)_95%)] pointer-events-none" />
    </div>
  );
}
