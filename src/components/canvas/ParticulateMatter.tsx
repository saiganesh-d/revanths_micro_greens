"use client";

import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

export default function ParticulateMatter({ count = 100, color = "#39ff14" }) {
  const mesh = useRef<THREE.Points>(null);

  const particlesPosition = useRef(new Float32Array(count * 3));

  // Initialize random positions
  if (particlesPosition.current.every((v) => v === 0)) {
    for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        particlesPosition.current[i3] = (Math.random() - 0.5) * 10;
        particlesPosition.current[i3 + 1] = (Math.random() - 0.5) * 10;
        particlesPosition.current[i3 + 2] = (Math.random() - 0.5) * 10;
    }
  }

  useFrame((state, delta) => {
    if (mesh.current) {
        mesh.current.rotation.y += delta * 0.05;
        mesh.current.rotation.x += delta * 0.02;
    }
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={particlesPosition.current}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color={color}
        transparent
        opacity={0.6}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
