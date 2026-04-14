"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Copy, Check, RotateCcw } from "lucide-react";
import DarkSectionBackground from "./DarkSectionBackground";

interface DeploySectionProps {
  sectionRef: React.RefObject<HTMLElement | null>;
  deployedUrl: string | null;
  isVisible: boolean;
  onReset: () => void;
}

export default function DeploySection({ sectionRef, deployedUrl, isVisible, onReset }: DeploySectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!deployedUrl) return;
    navigator.clipboard.writeText(deployedUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="scroll-section relative"
      style={{ background: "transparent" }}
    >
      <DarkSectionBackground color1="#22c55e" color2="#3b82f6" />
      <div className="max-w-xl w-full mx-auto px-6 flex flex-col items-center gap-10 relative z-10 text-center">

        {/* Live badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center gap-4"
        >
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full"
            style={{
              fontSize: "0.7rem",
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase" as const,
              background: "rgba(34, 197, 94, 0.10)",
              border: "1px solid rgba(34, 197, 94, 0.22)",
              color: "rgb(74, 222, 128)",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "rgb(74,222,128)" }} />
            Live
          </div>
        </motion.div>

        {/* Rocket icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.6, delay: 0.1, type: "spring", bounce: 0.5 }}
          className="relative"
        >
          <div
            className="w-24 h-24 rounded-3xl flex items-center justify-center text-5xl"
            style={{
              background: "rgba(34, 197, 94, 0.08)",
              border: "1px solid rgba(34, 197, 94, 0.18)",
              boxShadow: "0 0 40px rgba(34,197,94,0.12)",
            }}
          >
            🚀
          </div>
          {[1, 2].map((i) => (
            <motion.div
              key={i}
              className="absolute inset-0 rounded-3xl"
              style={{ border: "1px solid rgba(34,197,94,0.15)" }}
              animate={{ scale: [1, 1.3 + i * 0.2], opacity: [0.4, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.4, ease: "easeOut" }}
            />
          ))}
        </motion.div>

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col items-center gap-3"
        >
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
            App Deployed!
          </h2>
          <p
            style={{
              fontSize: "1.0625rem",
              fontWeight: 400,
              lineHeight: 1.65,
              color: "rgba(252, 251, 248, 0.55)",
              maxWidth: "26rem",
              margin: 0,
            }}
          >
            Your AI-generated application is live and ready to use.
          </p>
        </motion.div>

        {/* URL card — Lovable-style dark card */}
        {deployedUrl && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={isVisible ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="w-full overflow-hidden"
            style={{
              background: "#161616",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: "16px",
              boxShadow: "0 0 0 1px rgba(34,197,94,0.06), 0 8px 40px rgba(0,0,0,0.4)",
            }}
          >
            {/* URL row */}
            <div className="flex items-center gap-3 p-5">
              <div
                className="w-2 h-2 rounded-full shrink-0"
                style={{ background: "rgb(74,222,128)", boxShadow: "0 0 8px rgba(74,222,128,0.7)" }}
              />
              <span className="flex-1 font-mono text-left truncate" style={{ fontSize: "0.875rem", color: "rgb(74,222,128)" }}>
                {deployedUrl}
              </span>
              <button
                onClick={handleCopy}
                className="p-2 rounded-lg transition-all"
                style={{ color: "rgba(252,251,248,0.4)" }}
                title="Copy URL"
              >
                {copied
                  ? <Check className="w-4 h-4" style={{ color: "rgb(74,222,128)" }} />
                  : <Copy className="w-4 h-4" />
                }
              </button>
            </div>

            {/* Divider */}
            <div style={{ height: "1px", background: "rgba(255,255,255,0.05)" }} />

            {/* Action button */}
            <div className="flex gap-3 p-5">
              <a
                href={deployedUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-2 font-semibold py-3 rounded-xl transition-all text-sm"
                style={{
                  background: "rgb(34, 197, 94)",
                  color: "#111",
                  fontSize: "0.9375rem",
                  fontWeight: 600,
                }}
              >
                Open Application <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}

        {/* Reset — Lovable ghost button style */}
        <motion.button
          initial={{ opacity: 0, y: 16 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          onClick={onReset}
          className="flex items-center gap-2 px-6 py-3 rounded-full transition-all"
          style={{
            border: "1px solid rgba(255,255,255,0.08)",
            background: "rgba(255,255,255,0.03)",
            color: "rgba(252,251,248,0.45)",
            fontSize: "0.875rem",
            fontWeight: 500,
          }}
        >
          <RotateCcw className="w-4 h-4" />
          Build another app
        </motion.button>

      </div>
    </section>
  );
}
