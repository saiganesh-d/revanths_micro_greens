"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, Preload } from "@react-three/drei";
import { Suspense } from "react";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";

interface SceneProps {
  children: React.ReactNode;
  className?: string;
}

export default function Scene({ children, className }: SceneProps) {
  return (
    <div className={className}>
      <Canvas
        shadows
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        camera={{ position: [0, 0, 5], fov: 45 }}
      >
        <Suspense fallback={null}>
          <Environment preset="forest" blur={0.8} />
          
          {/* Main lighting setup */}
          <ambientLight intensity={0.5} />
          <spotLight
            position={[10, 10, 10]}
            angle={0.15}
            penumbra={1}
            intensity={1000} // High intensity for dramatic effect (new Three.js units)
            castShadow
            shadow-mapSize={[2048, 2048]}
          />
         <pointLight position={[-10, -10, -10]} intensity={500} color="#39ff14" />
          
          {children}

          <EffectComposer enableNormalPass={false}>
             <Bloom luminanceThreshold={0.2} mipmapBlur intensity={1.5} radius={0.4} />
             <Vignette eskil={false} offset={0.1} darkness={0.5} />
          </EffectComposer>

          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
}
