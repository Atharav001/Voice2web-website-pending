"use client";
import { motion } from "framer-motion";
import WaveAnimation from "./WaveAnimation";
import ThinkingDots from "./ThinkingDots";

interface MicButtonProps {
  state: "idle" | "recording" | "processing" | "done";
  toggleRecording: () => void;
}

export default function MicButton({ state, toggleRecording }: MicButtonProps) {
  const isRecording = state === "recording";
  const isProcessing = state === "processing";

  return (
    <div className="relative flex items-center justify-center w-36 h-36">
      <WaveAnimation isRecording={isRecording} />

      {/* Outer glow ring */}
      {!isProcessing && (
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: isRecording
              ? "radial-gradient(circle, rgba(236,72,153,0.15) 0%, transparent 70%)"
              : "radial-gradient(circle, rgba(59,130,246,0.1) 0%, transparent 70%)",
          }}
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      <motion.button
        whileHover={!isProcessing ? { scale: 1.07 } : {}}
        whileTap={!isProcessing ? { scale: 0.93 } : {}}
        animate={{
          boxShadow: isRecording
            ? "0px 0px 0px 4px rgba(236,72,153,0.2), 0px 0px 50px rgba(236,72,153,0.4)"
            : isProcessing
            ? "0px 0px 0px 4px rgba(139,92,246,0.15), 0px 0px 40px rgba(139,92,246,0.3)"
            : "0px 0px 0px 1px rgba(255,255,255,0.1), 0px 12px 50px rgba(0,0,0,0.4)",
        }}
        transition={{ duration: 0.4 }}
        className={`relative w-28 h-28 flex items-center justify-center rounded-full text-4xl z-10 transition-colors select-none ${
          isRecording
            ? "bg-[#281020] border border-pink-500/40 cursor-pointer"
            : isProcessing
            ? "bg-[#1c1c2c] border border-purple-500/30 cursor-default"
            : "bg-[#1c1c1c] border border-white/10 hover:border-blue-500/40 cursor-pointer"
        }`}
        onClick={isProcessing ? undefined : toggleRecording}
      >
        {isProcessing ? (
          <ThinkingDots />
        ) : (
          <span className="text-3xl select-none">🎤</span>
        )}
      </motion.button>
    </div>
  );
}
