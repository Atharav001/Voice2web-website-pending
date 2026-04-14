"use client";
import React from "react";
import { motion } from "framer-motion";

interface DarkSectionBackgroundProps {
  color1?: string;
  color2?: string;
}

export default function DarkSectionBackground({ color1 = "#a855f7", color2 = "#3b82f6" }: DarkSectionBackgroundProps) {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-[0]" style={{ background: "#101010" }}>
      {/* Dark gradient overlay to blend */}
      <div className="absolute inset-0" style={{
        background: "radial-gradient(circle at 50% 50%, rgba(20,20,20,0.3) 0%, #101010 80%)"
      }} />

      {/* Grid Pattern */}
      <motion.div 
        animate={{
          backgroundPosition: ["0px 0px", "40px 40px"]
        }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 3
        }}
        className="absolute inset-0 opacity-[0.2]"
        style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.12) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 70%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 70%)',
        }}
      />
      
      {/* Slow pulsing dark orbs */}
      <motion.div
        animate={{ 
          scale: [1, 1.15, 1],
          opacity: [0.15, 0.25, 0.15],
          x: [0, 60, 0]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[10%] left-[10%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] rounded-full filter blur-[150px]"
        style={{ background: color1 }}
      />
      <motion.div
        animate={{ 
          scale: [1, 1.25, 1],
          opacity: [0.15, 0.25, 0.15],
          x: [0, -60, 0]
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-[10%] right-[10%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] rounded-full filter blur-[150px]"
        style={{ background: color2 }}
      />
    </div>
  );
}
