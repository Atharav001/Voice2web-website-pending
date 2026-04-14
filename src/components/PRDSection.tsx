"use client";
import { motion } from "framer-motion";
import StreamingText from "./StreamingText";
import ThinkingDots from "./ThinkingDots";
import DarkSectionBackground from "./DarkSectionBackground";

interface PRDSectionProps {
  sectionRef: React.RefObject<HTMLElement | null>;
  prdText: string;
  isVisible: boolean;
}

const PRD_FIELDS = [
  { key: "app_name", label: "App Name" },
  { key: "frontend", label: "Frontend Stack" },
  { key: "backend", label: "Backend" },
  { key: "features", label: "Core Features" },
];

export default function PRDSection({ sectionRef, prdText, isVisible }: PRDSectionProps) {
  return (
    <section
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="scroll-section relative"
      style={{ background: "transparent" }}
    >
      <DarkSectionBackground color1="#a855f7" color2="#e0378a" />
      <div className="max-w-3xl w-full mx-auto px-6 flex flex-col items-center gap-10 relative z-10">

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="text-center flex flex-col items-center gap-4"
        >
          {/* Lovable-style step badge — minimal, dark pill */}
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full"
            style={{
              fontSize: "0.7rem",
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              background: "rgba(168, 85, 247, 0.12)",
              border: "1px solid rgba(168, 85, 247, 0.25)",
              color: "rgb(192, 132, 252)",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "rgb(192,132,252)" }} />
            Step 1 — Requirement Analysis
          </div>

          {/*
            Lovable section headings (below-fold dark area):
            ~40px, bold 700, pure white rgb(252,251,248)
            Subtitle: ~17px, rgba(252,251,248,0.55)
          */}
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
            Generating your PRD
          </h2>
          <p
            style={{
              fontSize: "1.0625rem",   /* ~17px */
              fontWeight: 400,
              lineHeight: 1.65,
              color: "rgba(252, 251, 248, 0.55)",
              maxWidth: "28rem",
              margin: 0,
            }}
          >
            AI is reading your prompt and generating a structured Product Requirements Document.
          </p>
        </motion.div>

        {/* PRD card — Lovable card style: #1a1a1a on #1c1c1c bg, barely visible border */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={isVisible ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.97 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="w-full overflow-hidden"
          style={{
            background: "#161616",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: "16px",
            boxShadow: "0 0 0 1px rgba(168,85,247,0.08), 0 8px 40px rgba(0,0,0,0.4)",
          }}
        >
          {/* Card header */}
          <div
            className="flex items-center justify-between px-6 py-4"
            style={{
              background: "#1c1c1c",
              borderBottom: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
                style={{ background: "rgba(168,85,247,0.12)" }}
              >
                📋
              </div>
              <div>
                <p style={{ fontSize: "0.875rem", fontWeight: 600, color: "rgb(252,251,248)", margin: 0 }}>
                  product_requirements.json
                </p>
                <p style={{ fontSize: "0.75rem", color: "rgba(252,251,248,0.4)", margin: 0 }}>
                  Auto-generated specification
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ThinkingDots />
              <span style={{ fontSize: "0.75rem", color: "rgb(192,132,252)", fontWeight: 500, marginLeft: "0.25rem" }}>
                Generating…
              </span>
            </div>
          </div>

          {/* PRD JSON body */}
          <div className="p-6">
            <StreamingText text={prdText} speed={12} className="text-sm" />
          </div>
        </motion.div>

        {/* Field pills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap gap-3 justify-center"
        >
          {PRD_FIELDS.map((f, i) => (
            <motion.div
              key={f.key}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.3, delay: 0.4 + i * 0.07 }}
              className="flex items-center gap-2 px-4 py-2 rounded-full"
              style={{
                background: "#242424",
                border: "1px solid rgba(255,255,255,0.06)",
                fontSize: "0.75rem",
                fontWeight: 500,
                color: "rgba(252,251,248,0.5)",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: "rgb(168,85,247)" }} />
              {f.label}
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
