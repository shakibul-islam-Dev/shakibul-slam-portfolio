"use client";
import { Suspense, useRef, useMemo, useState, useCallback } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Text, Preload, Html } from "@react-three/drei";
import * as THREE from "three";

const techItems = [
  { name: "HTML5", color: "#E34F26", geo: "box", desc: "Semantic Markup" },
  { name: "CSS3", color: "#264de4", geo: "box", desc: "Responsive Design" },
  { name: "Tailwind", color: "#06b6d4", geo: "octahedron", desc: "Utility-First CSS" },
  { name: "JavaScript", color: "#f5de19", geo: "dodecahedron", desc: "ES6+ & Async" },
  { name: "TypeScript", color: "#3178c6", geo: "octahedron", desc: "Type Safety" },
  { name: "React", color: "#61DAFB", geo: "icosahedron", desc: "Component UI" },
  { name: "Next.js", color: "#ffffff", geo: "box", desc: "Full-Stack React" },
  { name: "Node.js", color: "#83cd29", geo: "dodecahedron", desc: "Server Runtime" },
  { name: "Express", color: "#888888", geo: "cylinder", desc: "REST APIs" },
  { name: "MongoDB", color: "#00ed64", geo: "sphere", desc: "NoSQL Database" },
  { name: "GitHub", color: "#6e5494", geo: "icosahedron", desc: "Version Control" },
];

const TechNode = ({ name, color, geo, position, index, hovered, setHovered }) => {
  const meshRef = useRef();
  const ringRef = useRef();
  const glowRef = useRef();
  const initialPos = useMemo(() => new THREE.Vector3(...position), [position]);
  const [localHover, setLocalHover] = useState(false);

  const geometry = useMemo(() => {
    switch (geo) {
      case "box":
        return <boxGeometry args={[0.55, 0.55, 0.55]} />;
      case "octahedron":
        return <octahedronGeometry args={[0.35, 0]} />;
      case "dodecahedron":
        return <dodecahedronGeometry args={[0.32, 0]} />;
      case "icosahedron":
        return <icosahedronGeometry args={[0.35, 0]} />;
      case "cylinder":
        return <cylinderGeometry args={[0.25, 0.25, 0.5, 16]} />;
      case "sphere":
        return <sphereGeometry args={[0.3, 16, 16]} />;
      default:
        return <boxGeometry args={[0.5, 0.5, 0.5]} />;
    }
  }, [geo]);

  const isHovered = hovered === name;
  const isBlurred = hovered !== null && hovered !== name;

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();

    meshRef.current.rotation.x = t * 0.3 * (0.5 + index * 0.08);
    meshRef.current.rotation.y = t * 0.5 * (0.5 + index * 0.08);
    meshRef.current.position.y =
      initialPos.y + Math.sin(t * 0.6 + index * 0.8) * 0.15;

    if (isHovered) {
      meshRef.current.scale.lerp(new THREE.Vector3(1.6, 1.6, 1.6), 0.08);
    } else if (isBlurred) {
      meshRef.current.scale.lerp(new THREE.Vector3(0.7, 0.7, 0.7), 0.08);
    } else {
      meshRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.08);
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.2;
      ringRef.current.scale.setScalar(isHovered ? 1.4 : 0.7);
    }

    if (glowRef.current) {
      glowRef.current.material.opacity = isHovered
        ? 0.25 + Math.sin(t * 3) * 0.1
        : 0;
    }
  });

  const handlePointerOver = useCallback(
    (e) => {
      e.stopPropagation();
      setHovered(name);
      setLocalHover(true);
      document.body.style.cursor = "pointer";
    },
    [name, setHovered]
  );

  const handlePointerOut = useCallback(
    (e) => {
      e.stopPropagation();
      setHovered(null);
      setLocalHover(false);
      document.body.style.cursor = "default";
    },
    [setHovered]
  );

  return (
    <group position={position}>
      <Float speed={2} rotationIntensity={0.3} floatIntensity={0.4}>
        <group
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
        >
          <mesh ref={meshRef}>
            {geometry}
            <meshStandardMaterial
              color={color}
              transparent
              opacity={isBlurred ? 0.15 : 0.7}
              emissive={color}
              emissiveIntensity={isHovered ? 0.8 : 0.3}
              roughness={0.2}
              metalness={0.8}
            />
          </mesh>

          <mesh ref={glowRef} scale={1.8}>
            <sphereGeometry args={[0.4, 16, 16]} />
            <meshBasicMaterial
              color={color}
              transparent
              opacity={0}
              side={THREE.BackSide}
            />
          </mesh>

          <mesh ref={ringRef} scale={0.7}>
            <torusGeometry args={[0.5, 0.008, 8, 64]} />
            <meshBasicMaterial
              color={color}
              transparent
              opacity={isHovered ? 0.6 : 0.2}
            />
          </mesh>

          <Text
            position={[0, -0.55, 0]}
            fontSize={0.14}
            color={isHovered ? "#ffffff" : color}
            anchorX="center"
            anchorY="top"
            fillOpacity={isBlurred ? 0.2 : 0.9}
          >
            {name}
          </Text>

          {isHovered && (
            <Text
              position={[0, -0.72, 0]}
              fontSize={0.09}
              color="#94a3b8"
              anchorX="center"
              anchorY="top"
            >
              {techItems.find((t) => t.name === name)?.desc}
            </Text>
          )}
        </group>
      </Float>
    </group>
  );
};

const MouseFollower = () => {
  const { camera, pointer } = useThree();
  const target = useRef(new THREE.Vector3(0, 0, 0));

  useFrame(() => {
    target.current.x = THREE.MathUtils.lerp(target.current.x, pointer.x * 1.2, 0.03);
    target.current.y = THREE.MathUtils.lerp(target.current.y, pointer.y * 0.6, 0.03);
    camera.lookAt(target.current);
  });

  return null;
};

const TechOrbit = () => {
  const groupRef = useRef();
  const [hovered, setHovered] = useState(null);
  const radius = 3.2;

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.08;
  });

  return (
    <group ref={groupRef}>
      {techItems.map((tech, i) => {
        const angle = (i / techItems.length) * Math.PI * 2;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const y = Math.sin(angle * 2) * 0.4;
        return (
          <TechNode
            key={tech.name}
            {...tech}
            position={[x, y, z]}
            index={i}
            hovered={hovered}
            setHovered={setHovered}
          />
        );
      })}

      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.005, 8, 128]} />
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.12} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius * 0.6, 0.003, 8, 128]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.08} />
      </mesh>
    </group>
  );
};

const TechStackScene = () => {
  return (
    <div className="w-full h-[400px] md:h-[500px] relative">
      <Canvas
        camera={{ position: [0, 1, 6], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={0.6} />
        <pointLight position={[-3, 2, 3]} intensity={0.3} color="#3b82f6" />
        <pointLight position={[3, -2, -3]} intensity={0.2} color="#8b5cf6" />

        <Suspense fallback={null}>
          <MouseFollower />
          <TechOrbit />
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default TechStackScene;
