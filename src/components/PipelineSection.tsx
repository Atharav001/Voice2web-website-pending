"use client";
import { motion } from "framer-motion";
import StatusTimeline, { PipelineStep } from "./StatusTimeline";
import LogsTerminal, { LogEntry } from "./LogsTerminal";
import DarkSectionBackground from "./DarkSectionBackground";

interface PipelineSectionProps {
  sectionRef: React.RefObject<HTMLElement | null>;
  steps: PipelineStep[];
  logs: LogEntry[];
  isVisible: boolean;
}

export default function PipelineSection({ sectionRef, steps, logs, isVisible }: PipelineSectionProps) {
  const completedCount = steps.filter((s) => s.status === "done").length;
  const pct = Math.round((completedCount / steps.length) * 100);

  return (
    <section
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="scroll-section relative"
      style={{ background: "transparent" }}
    >
      <DarkSectionBackground color1="#3b82f6" color2="#06b6d4" />
      <div className="max-w-3xl w-full mx-auto px-6 flex flex-col items-center gap-10 relative z-10">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="text-center flex flex-col items-center gap-4"
        >
          {/* Step badge */}
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full"
            style={{
              fontSize: "0.7rem",
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase" as const,
              background: "rgba(61, 90, 241, 0.12)",
              border: "1px solid rgba(61, 90, 241, 0.25)",
              color: "rgb(129, 153, 250)",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "rgb(129,153,250)" }} />
            Step 2 — Building Your App
          </div>

          {/* Lovable h2: ~40px, 700-weight, white */}
          <h2
            style={{
              fontSize: "clamp(1.875rem, 4vw, 2.75rem)",
              fontWeight: 700,
              lineHeight: 1.15,
              letterSpacing: "-0.025em",
              color: "rgb(252, 251, 248)",
              margin: 0,
            }}
          >
            AI pipeline running
          </h2>
          <p
            style={{
              fontSize: "1.0625rem",
              fontWeight: 400,
              lineHeight: 1.65,
              color: "rgba(252, 251, 248, 0.55)",
              maxWidth: "28rem",
              margin: 0,
            }}
          >
            The AI is generating code, running tests, and preparing your app for deployment.
          </p>
        </motion.div>

        {/* Progress bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="w-full"
        >
          <div className="flex justify-between items-center mb-2">
            <span style={{ fontSize: "0.75rem", color: "rgba(252,251,248,0.4)", fontWeight: 500 }}>Pipeline Progress</span>
            <span style={{ fontSize: "0.75rem", color: "rgb(129,153,250)", fontFamily: "monospace", fontWeight: 600 }}>
              {pct}%
            </span>
          </div>
          <div
            className="w-full rounded-full overflow-hidden"
            style={{ height: "3px", background: "rgba(255,255,255,0.06)" }}
          >
            <motion.div
              className="h-full rounded-full"
              style={{
                background: "linear-gradient(90deg, #3d5af1 0%, #a855f7 100%)",
              }}
              initial={{ width: "0%" }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
          </div>
        </motion.div>

        {/* Two-column: pipeline steps + logs */}
        <div className="w-full grid md:grid-cols-[1fr_1fr] gap-5">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <StatusTimeline steps={steps} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <LogsTerminal logs={logs} />

            {/* Step count */}
            <div className="mt-4 flex items-center gap-3">
              <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.05)" }} />
              <span style={{ fontSize: "0.75rem", color: "rgba(252,251,248,0.3)", fontFamily: "monospace" }}>
                {completedCount} / {steps.length} steps complete
              </span>
              <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.05)" }} />
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
