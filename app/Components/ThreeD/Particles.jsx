"use client";
import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const seededRandom = (seed) => {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
};

const PARTICLE_COUNT = 800;
const CONNECTION_DISTANCE = 2.8;
const MAX_CONNECTIONS = 300;

const Particles = () => {
  const pointsRef = useRef();
  const linesRef = useRef();

  const [positions, colors] = useMemo(() => {
    const rand = seededRandom(42);
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const col = new Float32Array(PARTICLE_COUNT * 3);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      pos[i * 3] = (rand() - 0.5) * 40;
      pos[i * 3 + 1] = (rand() - 0.5) * 40;
      pos[i * 3 + 2] = (rand() - 0.5) * 30;

      const colorChoice = rand();
      if (colorChoice < 0.35) {
        col[i * 3] = 0.38;
        col[i * 3 + 1] = 0.62;
        col[i * 3 + 2] = 0.97;
      } else if (colorChoice < 0.6) {
        col[i * 3] = 0.55;
        col[i * 3 + 1] = 0.35;
        col[i * 3 + 2] = 0.97;
      } else {
        col[i * 3] = 0.9;
        col[i * 3 + 1] = 0.9;
        col[i * 3 + 2] = 1.0;
      }
    }

    return [pos, col];
  }, []);

  const linePositions = useMemo(
    () => new Float32Array(MAX_CONNECTIONS * 6),
    []
  );
  const lineColors = useMemo(() => new Float32Array(MAX_CONNECTIONS * 6), []);

  useFrame((state) => {
    if (!pointsRef.current || !linesRef.current) return;
    const time = state.clock.getElapsedTime();

    const posAttr = pointsRef.current.geometry.attributes.position;
    const arr = posAttr.array;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      arr[i3 + 1] += Math.sin(time * 0.25 + i * 0.015) * 0.003;
      arr[i3] += Math.cos(time * 0.18 + i * 0.012) * 0.002;
      arr[i3 + 2] += Math.sin(time * 0.15 + i * 0.008) * 0.001;
    }
    posAttr.needsUpdate = true;

    pointsRef.current.rotation.y = time * 0.012;

    let lineIdx = 0;
    const linePos = linesRef.current.geometry.attributes.position.array;
    const lineCol = linesRef.current.geometry.attributes.color.array;

    for (let i = 0; i < PARTICLE_COUNT && lineIdx < MAX_CONNECTIONS; i++) {
      for (let j = i + 1; j < PARTICLE_COUNT && lineIdx < MAX_CONNECTIONS; j++) {
        const i3 = i * 3;
        const j3 = j * 3;
        const dx = arr[i3] - arr[j3];
        const dy = arr[i3 + 1] - arr[j3 + 1];
        const dz = arr[i3 + 2] - arr[j3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist < CONNECTION_DISTANCE) {
          const alpha = 1 - dist / CONNECTION_DISTANCE;
          const l6 = lineIdx * 6;

          linePos[l6] = arr[i3];
          linePos[l6 + 1] = arr[i3 + 1];
          linePos[l6 + 2] = arr[i3 + 2];
          linePos[l6 + 3] = arr[j3];
          linePos[l6 + 4] = arr[j3 + 1];
          linePos[l6 + 5] = arr[j3 + 2];

          lineCol[l6] = 0.38 * alpha;
          lineCol[l6 + 1] = 0.62 * alpha;
          lineCol[l6 + 2] = 0.97 * alpha;
          lineCol[l6 + 3] = 0.38 * alpha;
          lineCol[l6 + 4] = 0.62 * alpha;
          lineCol[l6 + 5] = 0.97 * alpha;

          lineIdx++;
        }
      }
    }

    for (let k = lineIdx * 6; k < MAX_CONNECTIONS * 6; k++) {
      linePos[k] = 0;
      lineCol[k] = 0;
    }

    linesRef.current.geometry.attributes.position.needsUpdate = true;
    linesRef.current.geometry.attributes.color.needsUpdate = true;
    linesRef.current.geometry.setDrawRange(0, lineIdx * 2);
  });

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={PARTICLE_COUNT}
            array={positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={PARTICLE_COUNT}
            array={colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.06}
          vertexColors
          transparent
          opacity={0.9}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={MAX_CONNECTIONS * 2}
            array={linePositions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={MAX_CONNECTIONS * 2}
            array={lineColors}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.4}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
};

export default Particles;
