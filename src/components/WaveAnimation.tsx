"use client";
import { motion } from "framer-motion";

export default function WaveAnimation({ isRecording }: { isRecording: boolean }) {
  if (!isRecording) return null;

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      {[0, 1, 2, 3].map((i) => (
        <motion.span
          key={i}
          className="absolute rounded-full border border-pink-500/60"
          style={{ width: `${140 + i * 20}px`, height: `${140 + i * 20}px` }}
          initial={{ scale: 0.85, opacity: 0.7 }}
          animate={{
            scale: [0.85, 1.5],
            opacity: [0.6, 0],
          }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            delay: i * 0.35,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}
