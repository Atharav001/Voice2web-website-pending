"use client";
import { motion } from "framer-motion";

export default function AnimatedBackground() {
  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden"
      style={{ background: "#111111" }}
    >
      {/*
        ─── LOVABLE HERO GRADIENT ────────────────────────────
        The key insight from studying the actual Lovable site:
        The gradient covers the ENTIRE viewport — it's intensely vivid,
        NOT subtle. It reads as hot full-bleed color, not a hint of ambient.
        Colors from left→right, top→bottom:
          Top-left:    deep blue  (#1a2ddb / #2544e8)
          Top-center:  indigo-purple (#5b21b6 / #7c3aed)
          Top-right:   purple (#6d28d9)
          Bottom-left: magenta/crimson (#be185d / #db2777)
          Bottom-right: hot pink/rose (#f43f5e / #ec4899)
          Center:      deep amethyst (#4c1d95)
        These all bleed together through radial gradients creating
        the "mesh gradient" effect.
      ───────────────────────────────────────────────────────── */}

      {/* Full bleed base gradient layer — always visible under hero content */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 90% 80% at 10% 5%,  #1a3adb 0%, transparent 50%),
            radial-gradient(ellipse 75% 70% at 55% 0%,  #6d28d9 0%, transparent 50%),
            radial-gradient(ellipse 80% 70% at 90% 10%, #5b21b6 0%, transparent 50%),
            radial-gradient(ellipse 90% 80% at 5%  90%, #be185d 0%, transparent 55%),
            radial-gradient(ellipse 80% 70% at 80% 85%, #db2777 0%, transparent 55%),
            radial-gradient(ellipse 60% 60% at 50% 50%, #4c1d95 0%, transparent 65%),
            linear-gradient(160deg, #0d1a6e 0%, #1c0857 40%, #5b0a3a 80%, #3d0620 100%)
          `,
          opacity: 1,
        }}
      />

      {/* Animated breathing orb — BLUE, top-left anchor */}
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: "70vw",
          height: "70vw",
          maxWidth: 900,
          maxHeight: 900,
          background: "radial-gradient(circle, rgba(37, 68, 232, 0.90) 0%, rgba(37, 68, 232, 0.4) 40%, transparent 70%)",
          top: "-15%",
          left: "-10%",
          filter: "blur(30px)",
        }}
        animate={{ x: [0, 40, 0], y: [0, 30, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Animated breathing orb — VIOLET, center-top */}
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: "60vw",
          height: "60vw",
          maxWidth: 800,
          maxHeight: 800,
          background: "radial-gradient(circle, rgba(109, 40, 217, 0.85) 0%, rgba(109, 40, 217, 0.35) 40%, transparent 70%)",
          top: "-10%",
          left: "25%",
          filter: "blur(35px)",
        }}
        animate={{ x: [0, -30, 20, 0], y: [0, 40, 15, 0], scale: [1, 1.12, 0.95, 1] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Animated breathing orb — HOT PINK, bottom-right */}
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: "75vw",
          height: "75vw",
          maxWidth: 1000,
          maxHeight: 1000,
          background: "radial-gradient(circle, rgba(219, 39, 119, 0.90) 0%, rgba(219, 39, 119, 0.40) 40%, transparent 70%)",
          bottom: "-20%",
          right: "-15%",
          filter: "blur(30px)",
        }}
        animate={{ x: [0, -50, -20, 0], y: [0, -40, -20, 0], scale: [1, 1.10, 0.93, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Animated breathing orb — MAGENTA, bottom-left */}
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: "55vw",
          height: "55vw",
          maxWidth: 700,
          maxHeight: 700,
          background: "radial-gradient(circle, rgba(190, 24, 93, 0.80) 0%, rgba(190, 24, 93, 0.35) 40%, transparent 70%)",
          bottom: "-10%",
          left: "-5%",
          filter: "blur(35px)",
        }}
        animate={{ x: [0, 35, 15, 0], y: [0, -30, -15, 0], scale: [1, 1.06, 0.96, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Very subtle noise overlay for texture */}
      <div className="noise-overlay" />

      {/*
        ─── HERO-TO-DARK TRANSITION ──────────────────────────
        Fades the vivid gradient OUT at roughly the 100vh mark
        so the second section reads as clean charcoal #1c1c1c.
        The gradient is ONLY visible in the hero (first viewport).
      ───────────────────────────────────────────────────────── */}
      <div
        className="absolute inset-x-0 pointer-events-none"
        style={{
          top: "70vh",
          height: "35vh",
          background: "linear-gradient(to bottom, transparent 0%, #111111 100%)",
        }}
      />

      {/* Everything below the hero is plain #111111 background via the body/page styled bg */}
    </div>
  );
}