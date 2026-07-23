"use client";
import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Preload } from "@react-three/drei";
import Particles from "./Particles";
import FloatingShapes from "./FloatingShapes";

const CameraRig = () => {
  const groupRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.08) * 0.06;
      groupRef.current.rotation.x = Math.cos(t * 0.06) * 0.03;
    }
  });

  return (
    <group ref={groupRef}>
      <Particles />
      <FloatingShapes />
    </group>
  );
};

const Scene3D = () => {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.25} />
        <directionalLight position={[5, 5, 5]} intensity={0.4} />
        <pointLight position={[-5, -5, -5]} intensity={0.15} color="#3b82f6" />

        <Suspense fallback={null}>
          <CameraRig />
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default Scene3D;
