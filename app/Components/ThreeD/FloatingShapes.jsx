"use client";
import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

const Shape = ({ geometry, position, color, scale = 1, speed = 1 }) => {
  const meshRef = useRef();
  const initialY = position[1];

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.x = time * 0.3 * speed;
    meshRef.current.rotation.y = time * 0.5 * speed;
    meshRef.current.position.y = initialY + Math.sin(time * 0.8 * speed) * 0.3;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} position={position} scale={scale}>
        {geometry}
        <meshStandardMaterial
          color={color}
          transparent
          opacity={0.35}
          wireframe
          emissive={color}
          emissiveIntensity={0.15}
        />
      </mesh>
    </Float>
  );
};

const FloatingShapes = () => {
  const shapes = useMemo(
    () => [
      {
        geometry: <icosahedronGeometry args={[1, 1]} />,
        position: [-3.5, 1.5, -2],
        color: "#3b82f6",
        scale: 0.8,
        speed: 0.6,
      },
      {
        geometry: <octahedronGeometry args={[0.8, 0]} />,
        position: [3.8, -0.5, -3],
        color: "#8b5cf6",
        scale: 0.7,
        speed: 0.8,
      },
      {
        geometry: <torusGeometry args={[0.7, 0.25, 16, 32]} />,
        position: [-2.5, -1.8, -2.5],
        color: "#06b6d4",
        scale: 0.9,
        speed: 0.5,
      },
      {
        geometry: <dodecahedronGeometry args={[0.6, 0]} />,
        position: [2.8, 2, -4],
        color: "#ec4899",
        scale: 0.6,
        speed: 0.7,
      },
      {
        geometry: <tetrahedronGeometry args={[0.7, 0]} />,
        position: [0, -2.5, -3.5],
        color: "#10b981",
        scale: 0.8,
        speed: 0.9,
      },
      {
        geometry: <torusKnotGeometry args={[0.5, 0.15, 64, 8]} />,
        position: [-4, 0, -5],
        color: "#f59e0b",
        scale: 0.5,
        speed: 0.4,
      },
      {
        geometry: <icosahedronGeometry args={[0.5, 0]} />,
        position: [4.5, 1, -5.5],
        color: "#61DAFB",
        scale: 0.55,
        speed: 0.55,
      },
      {
        geometry: <coneGeometry args={[0.5, 1, 6]} />,
        position: [1, 2.8, -4.5],
        color: "#ef4444",
        scale: 0.6,
        speed: 0.65,
      },
    ],
    []
  );

  return (
    <group>
      {shapes.map((shape, i) => (
        <Shape key={i} {...shape} />
      ))}
    </group>
  );
};

export default FloatingShapes;
