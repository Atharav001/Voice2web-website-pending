"use client";
import { motion } from "framer-motion";

interface ScrollProgressProps {
  activeSection: number;
  totalSections: number;
  sectionLabels: string[];
}

export default function ScrollProgress({ activeSection, totalSections, sectionLabels }: ScrollProgressProps) {
  if (activeSection === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.4 }}
      className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-3"
    >
      {Array.from({ length: totalSections }).map((_, i) => (
        <div key={i} className="relative flex items-center justify-end gap-3 group">
          {/* Label tooltip */}
          <motion.span
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: i === activeSection ? 1 : 0 }}
            className="text-xs text-zinc-400 font-medium whitespace-nowrap text-right pointer-events-none"
          >
            {sectionLabels[i]}
          </motion.span>

          {/* Dot */}
          <motion.div
            animate={{
              scale: i === activeSection ? 1.4 : 1,
              backgroundColor: i === activeSection ? "#3d5af1" : i < activeSection ? "#22c55e" : "#2a2a2a",
              boxShadow:
                i === activeSection
                  ? "0 0 10px rgba(59,130,246,0.6)"
                  : i < activeSection
                  ? "0 0 6px rgba(34,197,94,0.3)"
                  : "none",
            }}
            transition={{ duration: 0.3 }}
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: "#2a2a2a" }}
          />
        </div>
      ))}

      {/* Vertical connector line */}
      <div className="absolute right-[3px] top-2 bottom-2 w-px bg-white/5 -z-10" />
    </motion.div>
  );
}
