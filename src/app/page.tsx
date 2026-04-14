"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import confetti from "canvas-confetti";
import { Layers } from "lucide-react";
import { AnimatePresence } from "framer-motion";

import AnimatedBackground from "@/components/AnimatedBackground";
import ScrollProgress from "@/components/ScrollProgress";
import HeroSection from "@/components/HeroSection";
import PRDSection from "@/components/PRDSection";
import PipelineSection from "@/components/PipelineSection";
import DeploySection from "@/components/DeploySection";

import { PipelineStep } from "@/components/StatusTimeline";
import { LogEntry } from "@/components/LogsTerminal";

// ─── Constants ────────────────────────────────────────────
const INITIAL_STEPS: PipelineStep[] = [
  { id: "speech", name: "Speech to Text", status: "pending" },
  { id: "prd",    name: "Generating PRD",  status: "pending" },
  { id: "plan",   name: "Task Planning",   status: "pending" },
  { id: "code",   name: "Code Generation", status: "pending" },
  { id: "build",  name: "Build & Verify",  status: "pending" },
  { id: "deploy", name: "Deployment",      status: "pending" },
];

const MOCK_PRD = `{
  "app_name": "Task Manager AI",
  "description": "A modern task management application powered by AI",
  "frontend": ["Next.js 14", "TailwindCSS", "Framer Motion"],
  "backend": ["Supabase", "Edge Functions"],
  "features": [
    "Real-time sync",
    "AI task suggestions",
    "Dark mode",
    "OAuth authentication"
  ],
  "deployment": "Vercel Edge Network"
}`;

const SECTION_LABELS = ["Record", "PRD", "Pipeline", "Deploy"];

// ─── Page ─────────────────────────────────────────────────
export default function Home() {
  const [state, setState] = useState<"idle" | "recording" | "processing" | "done">("idle");
  const [steps, setSteps] = useState<PipelineStep[]>(INITIAL_STEPS);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [transcript, setTranscript] = useState("");
  const [showPrd, setShowPrd] = useState(false);
  const [showPipeline, setShowPipeline] = useState(false);
  const [showDeploy, setShowDeploy] = useState(false);
  const [deployedUrl, setDeployedUrl] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState(0);

  // Section refs
  const heroRef    = useRef<HTMLElement>(null);
  const prdRef     = useRef<HTMLElement>(null);
  const pipelineRef = useRef<HTMLElement>(null);
  const deployRef  = useRef<HTMLElement>(null);

  // ── Helpers ────────────────────────────────────────────
  const scrollTo = useCallback((ref: React.RefObject<HTMLElement | null>, section: number) => {
    setTimeout(() => {
      ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(section);
    }, 200);
  }, []);

  const addLog = (text: string) =>
    setLogs((prev) => [...prev, { id: Math.random().toString(), text }]);

  const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

  // ── Pipeline mock ──────────────────────────────────────
  const runMockPipeline = useCallback(async () => {
    setState("processing");
    setLogs([]);
    setShowPrd(false);
    setShowPipeline(false);
    setShowDeploy(false);
    setDeployedUrl(null);
    setSteps(INITIAL_STEPS);

    addLog("Initializing Voice2App orchestrator…");
    await delay(800);

    // 1. Speech
    setSteps((s) => s.map((st) => st.id === "speech" ? { ...st, status: "running" } : st));
    addLog("Transcribing audio buffer…");
    await delay(1400);
    setTranscript("Build a modern task management app with dark mode.");
    setSteps((s) => s.map((st) => st.id === "speech" ? { ...st, status: "done", duration: "1.4s" } : st));

    // 2. PRD — scroll section 1 into view
    setSteps((s) => s.map((st) => st.id === "prd" ? { ...st, status: "running" } : st));
    addLog("Drafting Product Requirements Document…");
    setShowPrd(true);
    scrollTo(prdRef, 1);
    await delay(2400);
    setSteps((s) => s.map((st) => st.id === "prd" ? { ...st, status: "done", duration: "2.4s" } : st));

    // 3. Plan — scroll pipeline section into view
    setShowPipeline(true);
    scrollTo(pipelineRef, 2);
    setSteps((s) => s.map((st) => st.id === "plan" ? { ...st, status: "running" } : st));
    addLog("Breaking down tasks into subtasks…");
    await delay(1500);
    setSteps((s) => s.map((st) => st.id === "plan" ? { ...st, status: "done", duration: "1.5s" } : st));

    // 4. Code
    setSteps((s) => s.map((st) => st.id === "code" ? { ...st, status: "running" } : st));
    addLog("Generating src/app/page.tsx…");
    addLog("Generating src/components/TaskCard.tsx…");
    await delay(1800);
    setSteps((s) => s.map((st) => st.id === "code" ? { ...st, status: "done", duration: "1.8s" } : st));

    // 5. Build
    setSteps((s) => s.map((st) => st.id === "build" ? { ...st, status: "running" } : st));
    addLog("Running next build…");
    addLog("✓ No type errors");
    addLog("✓ Build complete (0 warnings)");
    await delay(2200);
    setSteps((s) => s.map((st) => st.id === "build" ? { ...st, status: "done", duration: "2.2s" } : st));

    // 6. Deploy — scroll deploy section into view
    setSteps((s) => s.map((st) => st.id === "deploy" ? { ...st, status: "running" } : st));
    addLog("Pushing to Vercel production edge…");
    const url = "https://task-manager-ai-beta.vercel.app";
    setDeployedUrl(url);
    await delay(1600);
    setSteps((s) => s.map((st) => st.id === "deploy" ? { ...st, status: "done", duration: "1.6s" } : st));
    addLog("✓ Deployment complete!");
    setState("done");
    setShowDeploy(true);
    scrollTo(deployRef, 3);

    // Confetti after scroll lands
    setTimeout(() => {
      confetti({ particleCount: 180, spread: 90, origin: { y: 0.5 }, zIndex: 1000 });
    }, 700);
  }, [scrollTo]);

  // ── Mic handler ────────────────────────────────────────
  const handleMicClick = useCallback(() => {
    if (state === "idle" || state === "done") {
      setState("recording");
      setTranscript("");
      setDeployedUrl(null);
      setShowPrd(false);
      setShowPipeline(false);
      setShowDeploy(false);
      setSteps(INITIAL_STEPS);
      setLogs([]);
    } else if (state === "recording") {
      runMockPipeline();
    }
  }, [state, runMockPipeline]);

  // ── Reset ──────────────────────────────────────────────
  const handleReset = useCallback(() => {
    setState("idle");
    setTranscript("");
    setDeployedUrl(null);
    setShowPrd(false);
    setShowPipeline(false);
    setShowDeploy(false);
    setSteps(INITIAL_STEPS);
    setLogs([]);
    scrollTo(heroRef, 0);
    setActiveSection(0);
  }, [scrollTo]);

  return (
    <main className="relative min-h-screen overflow-x-hidden" style={{ background: "transparent" }}>
      <AnimatedBackground />

      {/* Sticky Navbar */}
      <header
        className="fixed top-0 left-0 right-0 z-50 flex items-center px-6 pt-6 pb-12 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, rgba(17, 17, 17, 0.95) 0%, rgba(17, 17, 17, 0) 100%)",
        }}
      >
        {/* Brand */}
        <div className="flex items-center gap-3 pointer-events-auto">
          <svg width="34" height="34" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0 drop-shadow-md">
            <path d="M10 8C6.68629 8 4 10.6863 4 14C4 18 10 24 16 26C16 26 16 18 16 14C16 10.6863 13.3137 8 10 8Z" fill="url(#grad1)"/>
            <path d="M22 8C25.3137 8 28 10.6863 28 14C28 18 22 24 16 26C16 26 16 18 16 14C16 10.6863 18.6863 8 22 8Z" fill="#ff7043" style={{mixBlendMode: "screen"}} opacity="0.9" fillOpacity="1" />
            <path d="M22 8C25.3137 8 28 10.6863 28 14C28 18 22 24 16 26C16 26 16 18 16 14C16 10.6863 18.6863 8 22 8Z" fill="url(#grad2)"/>
            <defs>
              <linearGradient id="grad1" x1="4" y1="8" x2="16" y2="26" gradientUnits="userSpaceOnUse">
                <stop stopColor="#f43f5e" />
                <stop offset="1" stopColor="#a855f7" />
              </linearGradient>
              <linearGradient id="grad2" x1="16" y1="14" x2="28" y2="26" gradientUnits="userSpaceOnUse">
                <stop stopColor="#3b82f6" />
                <stop offset="1" stopColor="#1d4ed8" />
              </linearGradient>
            </defs>
          </svg>
          <span style={{ fontWeight: 700, fontSize: "1.375rem", letterSpacing: "-0.025em", color: "rgb(252,251,248)" }}>Voice2App</span>
        </div>

        {/* Status badge */}
        <div className="ml-auto pointer-events-auto">
          {state !== "idle" && (
            <div
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border ${
                state === "done"
                  ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                  : state === "recording"
                  ? "bg-pink-500/10 border-pink-500/20 text-pink-400"
                  : "bg-blue-500/10 border-blue-500/20 text-blue-400"
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{
                  background: state === "done" ? "#22c55e" : state === "recording" ? "#ec4899" : "#3b82f6",
                }}
              />
              {state === "done" ? "Deployed" : state === "recording" ? "Recording" : "Building"}
            </div>
          )}
        </div>
      </header>

      {/* ── Sections ───────────────────────────────────── */}
      {/* Add padding-top to account for fixed header */}
      <div className="pt-[60px]">

        {/* Section 1 — Hero */}
        <HeroSection
          sectionRef={heroRef}
          state={state}
          transcript={transcript}
          onMicClick={handleMicClick}
        />

        {/* Section 2 — PRD */}
        <AnimatePresence>
          {showPrd && (
            <PRDSection
              sectionRef={prdRef}
              prdText={MOCK_PRD}
              isVisible={showPrd}
            />
          )}
        </AnimatePresence>

        {/* Section 3 — Pipeline */}
        <AnimatePresence>
          {showPipeline && (
            <PipelineSection
              sectionRef={pipelineRef}
              steps={steps}
              logs={logs}
              isVisible={showPipeline}
            />
          )}
        </AnimatePresence>

        {/* Section 4 — Deploy */}
        <AnimatePresence>
          {showDeploy && (
            <DeploySection
              sectionRef={deployRef}
              deployedUrl={deployedUrl}
              isVisible={showDeploy}
              onReset={handleReset}
            />
          )}
        </AnimatePresence>

      </div>

      {/* Right-side scroll progress indicator */}
      <ScrollProgress
        activeSection={activeSection}
        totalSections={4}
        sectionLabels={SECTION_LABELS}
      />

      {/* Section dividers between content sections */}
      {showPrd && (
        <div className="absolute" style={{ display: "none" }} />
      )}
    </main>
  );
}
