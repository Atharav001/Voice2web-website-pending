"use client";
import { motion } from "framer-motion";

export type StepState = "pending" | "running" | "done" | "error";

export interface PipelineStep {
  id: string;
  name: string;
  status: StepState;
  duration?: string;
}

const STEP_ICONS: Record<string, string> = {
  speech: "🎙️",
  prd: "📋",
  plan: "🗺️",
  code: "⚡",
  build: "🔨",
  deploy: "🚀",
};

export default function StatusTimeline({ steps }: { steps: PipelineStep[] }) {
  return (
    <div className="flex flex-col gap-3 w-full">
      {steps.map((step, idx) => (
        <motion.div
          key={step.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{
            opacity: step.status === "pending" ? 0.4 : 1,
            x: 0,
          }}
          transition={{ duration: 0.4, delay: idx * 0.05 }}
          className={`relative flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300 ${
            step.status === "running"
              ? "bg-[#1a2040] border-blue-500/30 shadow-[0_0_20px_rgba(61,90,241,0.12)]"
              : step.status === "done"
              ? "bg-[#14261a] border-emerald-500/20"
              : step.status === "error"
              ? "bg-[#251414] border-red-500/20"
              : "bg-[#1c1c1c] border-white/5"
          }`}
        >
          {/* Step Icon */}
          <span className="text-xl shrink-0 w-8 text-center select-none">
            {STEP_ICONS[step.id] ?? "•"}
          </span>

          {/* Step Name */}
          <span
            className={`flex-1 text-sm font-semibold tracking-tight ${
              step.status === "running"
                ? "text-blue-300"
                : step.status === "done"
                ? "text-emerald-300"
                : step.status === "error"
                ? "text-red-300"
                : "text-slate-500"
            }`}
          >
            {step.name}
          </span>

          {/* Duration badge */}
          {step.duration && step.status === "done" && (
            <span className="text-xs text-slate-600 font-mono shrink-0">{step.duration}</span>
          )}

          {/* Status indicator */}
          <div className="shrink-0">
            {step.status === "running" ? (
              <motion.div
                className="w-2.5 h-2.5 rounded-full bg-blue-400"
                animate={{ scale: [1, 1.6, 1], opacity: [1, 0.4, 1] }}
                transition={{ repeat: Infinity, duration: 0.9 }}
              />
            ) : step.status === "done" ? (
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
            ) : step.status === "error" ? (
              <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
            ) : (
              <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
            )}
          </div>

          {/* Running shimmer overlay */}
          {step.status === "running" && (
            <motion.div
              className="absolute inset-0 rounded-2xl pointer-events-none overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <motion.div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, transparent 0%, rgba(59,130,246,0.05) 50%, transparent 100%)",
                  backgroundSize: "200% 100%",
                }}
                animate={{ backgroundPosition: ["200% center", "-200% center"] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
            </motion.div>
          )}
        </motion.div>
      ))}
    </div>
  );
}
