"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

// This is the actual 3D object
function CoreMesh({ velocity, temperature }: { velocity: number; temperature: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  // This runs 60 times per second to animate the object
  useFrame((state, delta) => {
    if (meshRef.current) {
      // The faster the velocity from Python, the faster this spins!
      meshRef.current.rotation.y += (velocity * 0.5 + 0.2) * delta;
      meshRef.current.rotation.x += 0.2 * delta;
    }
  });

  // If the temp goes over 70, it turns glowing red. Otherwise, futuristic cyan.
  const isHot = temperature > 70;
  const coreColor = isHot ? "#ef4444" : "#06b6d4"; 

  return (
    <mesh ref={meshRef}>
      {/* A complex, futuristic geometric shape */}
      <torusKnotGeometry args={[9, 2.5, 128, 32]} />
      {/* The glowing sci-fi material */}
      <meshStandardMaterial 
        color={coreColor} 
        emissive={coreColor}
        emissiveIntensity={isHot ? 2 : 0.8}
        wireframe={true} 
      />
    </mesh>
  );
}

// This is the canvas wrapper we will import into our dashboard
export default function RobotCore({ velocity, temperature }: { velocity: number; temperature: number }) {
  return (
    <div className="w-full h-full relative cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0, 25], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <CoreMesh velocity={velocity} temperature={temperature} />
        {/* Allows the user to drag and rotate the 3D model with their mouse! */}
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={velocity} />
      </Canvas>
      
      {/* Sci-fi UI overlay */}
      <div className="absolute bottom-4 left-6 text-xs font-mono text-cyan-500/50 tracking-widest">
        INTERACTIVE 3D TELEMETRY ENABLED
      </div>
    </div>
  );
}