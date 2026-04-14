"use client";
import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export interface LogEntry {
  id: string;
  text: string;
}

export default function LogsTerminal({ logs }: { logs: LogEntry[] }) {
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logRef.current?.scrollTo({
      top: logRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [logs]);

  return (
    <div className="rounded-2xl overflow-hidden border border-white/5 shadow-[0_0_40px_rgba(0,0,0,0.3)]">
      {/* Terminal header bar */}
      <div className="flex items-center gap-2 px-4 py-3 bg-[#1c1c1c] border-b border-white/5">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/70" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
          <div className="w-3 h-3 rounded-full bg-emerald-500/70" />
        </div>
        <span className="ml-2 text-xs text-slate-500 font-mono tracking-wide">pipeline.log</span>
        <div className="ml-auto flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs text-emerald-500 font-mono">live</span>
        </div>
      </div>

      {/* Log body */}
      <div
        ref={logRef}
        className="bg-[#141414] p-4 h-[200px] overflow-y-auto font-mono text-xs leading-relaxed space-y-1.5"
      >
        <AnimatePresence initial={false}>
          {logs.map((l) => (
            <motion.div
              key={l.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25 }}
              className="flex gap-2"
            >
              <span className="text-blue-500 select-none shrink-0">›</span>
              <span className="text-slate-300">{l.text}</span>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Blinking cursor */}
        <div className="flex gap-2 mt-1">
          <span className="text-blue-500 select-none">›</span>
          <span className="text-slate-600 animate-pulse">█</span>
        </div>
      </div>
    </div>
  );
}
