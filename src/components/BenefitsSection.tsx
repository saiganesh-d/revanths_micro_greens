"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const benefits = [
  {
    icon: "👁️",
    title: "Enhanced Vision",
    description: "Rich in Vitamin A and lutein for optimal eye health",
    color: "#39ff14",
  },
  {
    icon: "❤️",
    title: "Heart Health",
    description: "Omega-3 and antioxidants support cardiovascular function",
    color: "#ff4444",
  },
  {
    icon: "🧠",
    title: "Brain Power",
    description: "Essential nutrients boost cognitive function and memory",
    color: "#9c27b0",
  },
  {
    icon: "💪",
    title: "Muscle Recovery",
    description: "High protein content aids in tissue repair and growth",
    color: "#ff9800",
  },
  {
    icon: "🦴",
    title: "Bone Strength",
    description: "Calcium and Vitamin K for stronger, healthier bones",
    color: "#4caf50",
  },
  {
    icon: "✨",
    title: "Radiant Skin",
    description: "Vitamins C & E promote collagen production and glow",
    color: "#e91e63",
  },
];

const stats = [
  { value: "40x", label: "More Nutrients", description: "Than mature plants" },
  { value: "7", label: "Days to Harvest", description: "From seed to table" },
  { value: "100%", label: "Organic & Fresh", description: "No pesticides" },
];

export default function BenefitsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const ctx = gsap.context(() => {
      // Animate title
      gsap.fromTo(
        ".benefits-title",
        { opacity: 0, y: 30 },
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

      // Animate cards with stagger
      gsap.fromTo(
        ".benefit-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 80%",
          },
        }
      );

      // Animate stats
      gsap.fromTo(
        ".stat-card",
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.15,
          scrollTrigger: {
            trigger: ".stats-section",
            start: "top 85%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="benefits"
      className="min-h-screen py-20 px-4 relative overflow-hidden bg-gradient-to-b from-soil-900 via-soil-800 to-soil-900"
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-neon-green/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-neon-soft/10 rounded-full blur-3xl" />

        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle at center, rgba(57,255,20,0.3) 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="benefits-title text-4xl md:text-6xl font-bold mb-4">
            <span className="gradient-text">The Science of</span>
            <br />
            <span className="text-white">Micronutrition</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Microgreens contain up to 40x more nutrients than mature plants.
            Here&apos;s how they power your body.
          </p>
        </div>

        {/* Benefits Grid */}
        <div
          ref={cardsRef}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20"
        >
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="benefit-card group relative rounded-2xl p-6 bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Hover glow effect */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at 50% 50%, ${benefit.color}15 0%, transparent 70%)`,
                }}
              />

              <div className="relative z-10">
                <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {benefit.icon}
                </div>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ color: benefit.color }}
                >
                  {benefit.title}
                </h3>
                <p className="text-gray-400">{benefit.description}</p>

                {/* Bottom accent line */}
                <div
                  className="mt-4 h-0.5 rounded-full w-0 group-hover:w-full transition-all duration-500"
                  style={{ background: `linear-gradient(90deg, ${benefit.color}, transparent)` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="stats-section grid sm:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="stat-card text-center rounded-2xl p-8 bg-gradient-to-br from-white/10 to-white/5 border border-white/10"
            >
              <div className="text-5xl md:text-6xl font-bold gradient-text mb-2">
                {stat.value}
              </div>
              <div className="text-white font-semibold mb-1">{stat.label}</div>
              <div className="text-gray-500 text-sm">{stat.description}</div>
            </div>
          ))}
        </div>

        {/* DNA-like decorative element */}
        <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-20 opacity-20 pointer-events-none">
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              className="flex justify-between mb-4"
              style={{ transform: `translateX(${Math.sin(i * 0.5) * 20}px)` }}
            >
              <div className="w-3 h-3 rounded-full bg-neon-green" />
              <div className="flex-1 h-0.5 bg-neon-green/50 self-center mx-2" />
              <div className="w-3 h-3 rounded-full bg-neon-soft" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
