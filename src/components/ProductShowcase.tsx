"use client";

import { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const products = [
  {
    id: 1,
    name: "Radish Rambo",
    color: "#ff4444",
    colorLight: "#ff444420",
    flavor: "Spicy, peppery, crisp",
    nutrients: "Vit E, Vit C, Zinc",
    benefits: "Skin & Vision: High Vitamin E promotes glowing skin; Zinc aids cellular repair.",
    icon: "🌶️",
    image: "radish",
  },
  {
    id: 2,
    name: "Broccoli",
    color: "#39ff14",
    colorLight: "#39ff1420",
    flavor: "Mild, crunchy, fresh",
    nutrients: "Sulforaphane, Vit K, C",
    benefits: "Anti-Cancer & Bone Health: Sulforaphane is a potent antioxidant linked to cancer prevention.",
    icon: "🥦",
    image: "broccoli",
  },
  {
    id: 3,
    name: "Pea Shoots",
    color: "#4caf50",
    colorLight: "#4caf5020",
    flavor: "Sweet, nutty, fresh pea",
    nutrients: "Protein, Iron, Vit C",
    benefits: "Muscle & Energy: High protein content supports muscle recovery; Iron combats fatigue.",
    icon: "🌱",
    image: "pea",
  },
  {
    id: 4,
    name: "Sunflower",
    color: "#ffeb3b",
    colorLight: "#ffeb3b20",
    flavor: "Nutty, crunchy",
    nutrients: "Healthy Fats, Vit B, D",
    benefits: "Heart Health: Rich in healthy fats and folate which support cardiovascular systems.",
    icon: "🌻",
    image: "sunflower",
  },
  {
    id: 5,
    name: "Amaranth",
    color: "#e91e63",
    colorLight: "#e91e6320",
    flavor: "Earthy, spinach-like",
    nutrients: "Vit K, C, Calcium",
    benefits: "Bone Strength: High Calcium and Vitamin K are essential for bone density.",
    icon: "🌿",
    image: "amaranth",
  },
];

import Scene from "./canvas/Scene";
import MicrogreenPlant from "./canvas/MicrogreenPlant";
import { Float, ContactShadows } from "@react-three/drei";

function PlantIllustration({ color, isActive }: { color: string; isActive: boolean }) {
  return (
    <div className={`relative w-full h-full transition-all duration-700 ${isActive ? 'scale-100 opacity-100' : 'scale-90 opacity-60'}`}>
       <Scene className="w-full h-full">
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={10} castShadow />
          
          <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5} floatingRange={[-0.1, 0.1]}>
            <group rotation={[0, Math.PI / 4, 0]}>
               <MicrogreenPlant position={[0, -1, 0]} color={color} scale={1.5} />
            </group>
          </Float>
          
          <ContactShadows position={[0, -2, 0]} opacity={0.4} scale={10} blur={2.5} far={4} color={color} />
       </Scene>
    </div>
  );
}

export default function ProductShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".product-title",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );

      gsap.fromTo(
        ".product-card",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          scrollTrigger: {
            trigger: ".product-cards",
            start: "top 85%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeProduct = products[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="products"
      className="min-h-screen py-24 px-4 relative bg-soil-900"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-neon-green/5 to-transparent" />
        <div className="absolute bottom-0 right-0 w-1/3 h-1/2 bg-gradient-to-tl from-neon-soft/5 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="product-title inline-block px-4 py-2 rounded-full text-sm font-medium bg-neon-green/10 text-neon-green border border-neon-green/20 mb-6">
            Our Collection
          </span>
          <h2 className="product-title text-4xl md:text-6xl font-bold mb-4">
            <span className="gradient-text">Premium Varieties</span>
          </h2>
          <p className="product-title text-gray-400 text-lg max-w-2xl mx-auto">
            Handpicked for maximum nutrition and exceptional flavor
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Product Visual */}
          <div className="relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden bg-gradient-to-br from-white/5 to-transparent border border-white/10">
            {/* Animated background based on active product */}
            <div
              className="absolute inset-0 transition-all duration-700"
              style={{
                background: `radial-gradient(circle at 50% 100%, ${activeProduct.colorLight} 0%, transparent 60%)`,
              }}
            />

            <PlantIllustration color={activeProduct.color} isActive={true} />

            {/* Product name overlay */}
            <div className="absolute bottom-6 left-6 right-6">
              <div className="flex items-center gap-3">
                <span className="text-4xl">{activeProduct.icon}</span>
                <div>
                  <h3 className="text-2xl font-bold text-white">{activeProduct.name}</h3>
                  <p className="text-gray-400 text-sm">{activeProduct.flavor}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Product selector */}
            <div className="product-cards flex flex-wrap gap-3">
              {products.map((product, index) => (
                <button
                  key={product.id}
                  onClick={() => setActiveIndex(index)}
                  className={`product-card flex items-center gap-2 px-5 py-3 rounded-2xl transition-all duration-300 border-2 ${
                    activeIndex === index
                      ? "bg-white/10 shadow-lg scale-105"
                      : "bg-white/5 border-transparent hover:bg-white/10 hover:scale-102"
                  }`}
                  style={{
                    borderColor: activeIndex === index ? product.color : "transparent",
                    boxShadow: activeIndex === index ? `0 0 30px ${product.color}30` : "none",
                  }}
                >
                  <span className="text-xl">{product.icon}</span>
                  <span className="font-medium text-sm whitespace-nowrap">{product.name}</span>
                </button>
              ))}
            </div>

            {/* Progress indicator */}
            <div className="flex gap-2">
              {products.map((product, index) => (
                <div
                  key={product.id}
                  className="h-1 rounded-full flex-1 transition-all duration-300 cursor-pointer"
                  style={{
                    background: index <= activeIndex
                      ? `linear-gradient(90deg, ${product.color}, ${product.color}80)`
                      : "rgba(255,255,255,0.1)",
                  }}
                  onClick={() => setActiveIndex(index)}
                />
              ))}
            </div>

            {/* Product details card */}
            <div
              className="rounded-3xl p-8 transition-all duration-500 border"
              style={{
                background: `linear-gradient(135deg, ${activeProduct.colorLight} 0%, rgba(255,255,255,0.05) 100%)`,
                borderColor: `${activeProduct.color}30`,
              }}
            >
              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm font-medium" style={{ color: activeProduct.color }}>
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Key Nutrients
                  </div>
                  <p className="text-white font-medium">{activeProduct.nutrients}</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm font-medium" style={{ color: activeProduct.color }}>
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                    </svg>
                    Health Benefits
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed">{activeProduct.benefits}</p>
                </div>
              </div>

              <button
                className="w-full sm:w-auto px-8 py-4 rounded-full font-bold text-soil-900 transition-all duration-300 hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2"
                style={{
                  background: `linear-gradient(135deg, ${activeProduct.color} 0%, ${activeProduct.color}cc 100%)`,
                  boxShadow: `0 10px 40px ${activeProduct.color}40`,
                }}
              >
                Order {activeProduct.name}
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
