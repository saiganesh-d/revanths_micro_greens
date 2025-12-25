"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Scene from "./canvas/Scene";
import MicrogreenPlant from "./canvas/MicrogreenPlant";
import ParticulateMatter from "./canvas/ParticulateMatter";
import { Float, ScrollControls } from "@react-three/drei";

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate hero text content
      gsap.fromTo(
        ".hero-text",
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: "power3.out" }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-soil-900"
    >
      {/* 3D Background/Foreground Layer */}
      <div className="absolute inset-0 z-0">
        <Scene className="w-full h-full">
          <color attach="background" args={["#1a1a1a"]} /> {/* Match bg-soil-900 */}
          
          <ParticulateMatter count={300} color="#39ff14" />
          
          <Float speed={1} rotationIntensity={0.5} floatIntensity={0.5}>
             {/* Main Hero Plant Cluster */}
            <group position={[2, -1, 0]} rotation={[0, -0.5, 0]}>
               <MicrogreenPlant position={[0, 0, 0]} scale={1} delay={0} color="#39ff14" />
               <MicrogreenPlant position={[-0.5, -0.2, 0.5]} scale={0.8} delay={1} color="#4caf50" />
               <MicrogreenPlant position={[0.5, -0.4, -0.5]} scale={0.9} delay={2} color="#66bb6a" />
            </group>
          </Float>
        </Scene>
      </div>

      {/* Gradient Overlays for integration */}
      <div className="absolute inset-0 pointer-events-none z-0">
         <div className="absolute inset-0 bg-gradient-to-r from-soil-900 via-soil-900/80 to-transparent" />
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center w-full">
        {/* Text content */}
        <div className="text-center lg:text-left">
          <div className="hero-text mb-4">
            <span className="inline-block px-4 py-2 rounded-full text-sm font-medium bg-neon-green/10 text-neon-green border border-neon-green/20 mb-6 backdrop-blur-sm">
              Premium Microgreens
            </span>
          </div>

          <h1 className="hero-text text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="gradient-text">Nutrition,</span>
            <br />
            <span className="text-white">Condensed.</span>
          </h1>

          <p className="hero-text text-lg md:text-xl text-gray-400 max-w-xl mb-10 mx-auto lg:mx-0">
            Experience the power of nature in its most potent form.
            Premium microgreens with <span className="text-neon-green font-semibold">40x more nutrients</span> than mature plants.
          </p>

          <div className="hero-text flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a href="#products" className="btn-primary group">
              <span>Explore Varieties</span>
              <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a href="#contact" className="group px-8 py-4 rounded-full font-semibold border-2 border-neon-green/30 text-white hover:bg-neon-green/10 transition-all flex items-center justify-center backdrop-blur-md">
              Get In Touch
            </a>
          </div>

          {/* Trust badges */}
          <div className="hero-text mt-12 flex items-center gap-8 justify-center lg:justify-start text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <span className="text-neon-green">✓</span> 100% Organic
            </div>
            <div className="flex items-center gap-2">
              <span className="text-neon-green">✓</span> Farm Fresh
            </div>
            <div className="flex items-center gap-2">
              <span className="text-neon-green">✓</span> Lab Tested
            </div>
          </div>
        </div>

        {/* 3D Placeholder/Alignment Div (The 3D is background, but this pushes grid if needed) */}
        <div className="hidden lg:block h-[500px]" /> 
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20">
        <div className="flex flex-col items-center gap-2 text-gray-500">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-6 h-10 rounded-full border-2 border-gray-600 flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-neon-green rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
