"use client";

import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Float, Instance, Instances } from "@react-three/drei";

// Procedural leaf shape
const leafShape = new THREE.Shape();
leafShape.moveTo(0, 0);
leafShape.bezierCurveTo(0.1, 0.1, 0.4, 0.5, 0, 1);
leafShape.bezierCurveTo(-0.4, 0.5, -0.1, 0.1, 0, 0);

const leafGeo = new THREE.ShapeGeometry(leafShape);
leafGeo.applyMatrix4(new THREE.Matrix4().makeScale(0.3, 0.3, 0.3));

interface MicrogreenPlantProps {
  position?: [number, number, number];
  color?: string;
  delay?: number;
  scale?: number;
}

export default function MicrogreenPlant({
  position = [0, 0, 0],
  color = "#39ff14",
  delay = 0,
  scale = 1,
}: MicrogreenPlantProps) {
  const stemRef = useRef<THREE.Mesh>(null);
  const leafGroupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  // Generate a random organic curve for the stem
  const curve = useMemo(() => {
    const points = [];
    for (let i = 0; i < 5; i++) {
      points.push(
        new THREE.Vector3(
          Math.sin(i * 0.5) * 0.1 + (Math.random() - 0.5) * 0.1,
          i * 0.5,
          Math.cos(i * 0.5) * 0.1 + (Math.random() - 0.5) * 0.1
        )
      );
    }
    return new THREE.CatmullRomCurve3(points);
  }, []);

  const tubeGeo = useMemo(() => {
    return new THREE.TubeGeometry(curve, 20, 0.03, 8, false);
  }, [curve]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (stemRef.current) {
      // Wind sway effect
      stemRef.current.rotation.z = Math.sin(t * 0.5 + delay) * 0.05;
      stemRef.current.rotation.x = Math.cos(t * 0.3 + delay) * 0.05;
    }
    if (leafGroupRef.current) {
      // Leaf flutter
      leafGroupRef.current.rotation.y = Math.sin(t * 1 + delay) * 0.1;
    }
  });

  return (
    <group position={position} scale={scale} onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)}>
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        <group ref={stemRef}>
          {/* Stem */}
          <mesh geometry={tubeGeo}>
            <meshStandardMaterial
              color={color}
              roughness={0.4}
              metalness={0.1}
              emissive={hovered ? color : "#000000"}
              emissiveIntensity={hovered ? 0.5 : 0}
            />
          </mesh>

          {/* Leaves */}
          <group ref={leafGroupRef} position={[0, 2, 0]}>
            <mesh geometry={leafGeo} position={[0.1, -0.2, 0]} rotation={[0.5, 0, -0.5]}>
              <meshStandardMaterial color={color} side={THREE.DoubleSide} transparent opacity={0.9} />
            </mesh>
            <mesh geometry={leafGeo} position={[-0.1, -0.1, 0.1]} rotation={[0.3, 2, 0.5]}>
              <meshStandardMaterial color={color} side={THREE.DoubleSide} transparent opacity={0.9} />
            </mesh>
            <mesh geometry={leafGeo} position={[0, 0, -0.1]} rotation={[0.4, 3, -0.2]}>
              <meshStandardMaterial color={color} side={THREE.DoubleSide} transparent opacity={0.9} />
            </mesh>
          </group>
        </group>
      </Float>
    </group>
  );
}
