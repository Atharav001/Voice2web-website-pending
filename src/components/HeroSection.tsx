"use client";
import { motion, AnimatePresence } from "framer-motion";
import MicButton from "./MicButton";
import TypewriterAnimation from "./TypewriterAnimation";

interface HeroSectionProps {
  sectionRef: React.RefObject<HTMLElement | null>;
  state: "idle" | "recording" | "processing" | "done";
  transcript: string;
  onMicClick: () => void;
}

export default function HeroSection({ sectionRef, state, transcript, onMicClick }: HeroSectionProps) {
  const isActive = state === "idle" || state === "recording";

  const statusLabel = {
    idle: "Tap the mic to start",
    recording: "Listening…  tap again to build",
    processing: "Building your app…",
    done: "App deployed! Scroll down to see it",
  }[state];

  return (
    <section
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="scroll-section"
    >
      <div className="max-w-3xl w-full mx-auto px-6 flex flex-col items-center justify-center text-center gap-8">

        <AnimatePresence mode="wait">
          {isActive ? (
            <motion.div
              key="headline"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex flex-col items-center gap-6"
            >
              {/* 
                Lovable hero headline:
                - Font size: ~72-80px on desktop (Lovable uses ~4.5rem–5rem)  
                - Font weight: bold/extrabold
                - Color: pure white rgb(252,251,248)
                - No gradient — plain white, very clean
                - Subtitle: ~20px, rgba(252,251,248,0.65)
              */}
              <h1
                style={{
                  fontSize: "clamp(3rem, 7vw, 5rem)",
                  fontWeight: 700,
                  lineHeight: 1.08,
                  letterSpacing: "-0.03em",
                  color: "rgb(252, 251, 248)",
                  margin: 0,
                }}
              >
                Build something{" "}
                <span
                  style={{
                    /* Lovable: the accent word gets the vivid blue→purple→pink gradient */
                    background: "linear-gradient(135deg, #3d5af1 0%, #a855f7 45%, #e0378a 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  amazing.
                </span>
              </h1>

              {/* Lovable subtitle: ~20px, muted white at 65% opacity */}
              <p
                style={{
                  fontSize: "1.25rem",      /* 20px — exactly what Lovable uses */
                  fontWeight: 400,
                  lineHeight: 1.55,
                  color: "rgba(252, 251, 248, 0.65)",
                  maxWidth: "30rem",
                  margin: 0,
                }}
              >
                Describe your app by voice — AI generates, builds, and deploys it in seconds.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="transcript"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl px-8 py-6 max-w-2xl w-full text-left"
              style={{
                background: "#1c1c1c",
                border: "1px solid rgba(255,255,255,0.07)",
                boxShadow: "0 4px 40px rgba(0,0,0,0.5)",
              }}
            >
              <p
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "rgba(252,251,248,0.35)",
                  marginBottom: "0.75rem",
                }}
              >
                Your prompt
              </p>
              <p
                style={{
                  fontSize: "1.5rem",
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  color: "rgb(252,251,248)",
                  lineHeight: 1.3,
                }}
              >
                &ldquo;{transcript || "…"}&rdquo;
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mic Button */}
        <motion.div
          animate={{ scale: state === "recording" ? 1.05 : 1 }}
          transition={{ duration: 0.3 }}
        >
          <MicButton state={state} toggleRecording={onMicClick} />
        </motion.div>

        {/* Status label — 14px, muted */}
        <AnimatePresence mode="wait">
          <motion.p
            key={state}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
            style={{
              fontSize: "0.875rem",
              fontWeight: 500,
              letterSpacing: "0.02em",
              color:
                state === "recording"
                  ? "#f472b6"
                  : state === "processing"
                  ? "#c084fc"
                  : state === "done"
                  ? "#4ade80"
                  : "rgba(252,251,248,0.35)",
            }}
          >
            {statusLabel}
          </motion.p>
        </AnimatePresence>

        {/* Typewriter Animation - only show in idle state */}
        <AnimatePresence>
          {state === "idle" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.5 }}
            >
              <TypewriterAnimation />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll hint */}
        <AnimatePresence>
          {state === "idle" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 1.5 }}
              className="absolute bottom-10 flex flex-col items-center gap-2"
            >
              <span
                style={{
                  fontSize: "0.7rem",
                  fontWeight: 500,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "rgba(252,251,248,0.5)",
                }}
              >
                scroll to explore
              </span>
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                style={{ color: "rgba(252,251,248,0.4)", fontSize: "1.25rem" }}
              >
                ↓
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
