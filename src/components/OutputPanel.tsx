"use client";

import { motion } from "framer-motion";
import StreamingText from "./StreamingText";
import { ExternalLink, Copy } from "lucide-react";

interface OutputPanelProps {
  prdText: string;
  showPrd: boolean;
  deployedUrl: string | null;
}

export function OutputPanel({ prdText, showPrd, deployedUrl }: OutputPanelProps) {
  return (
    <div className="flex flex-col gap-4 h-full">
      {/* PRD Viewer */}
      {showPrd && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98, filter: "blur(4px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.5 }}
          className="glass-panel rounded-xl p-6 border-white/10 flex-1 flex flex-col flex-grow max-h-[500px]"
        >
          <h3 className="text-white font-medium mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse-slow"></span>
            Generated PRD
          </h3>
          <div className="flex-1 overflow-auto bg-black/40 rounded-lg p-5 border border-white/5">
            <StreamingText text={prdText} speed={10} />
          </div>
        </motion.div>
      )}

      {/* Deployed Result */}
      {deployedUrl && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, type: "spring", bounce: 0.5 }}
          className="glass-panel-heavy rounded-xl p-6 border-purple-500/40 relative overflow-hidden group shadow-[0_0_40px_-10px_rgba(168,85,247,0.3)]"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 via-blue-600/10 to-pink-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <h3 className="text-white font-medium mb-2 flex items-center gap-2">
            🚀 Deployment Successful
          </h3>
          <p className="text-zinc-400 text-sm mb-4">Your AI app is live and ready to use.</p>
          
          <div className="flex items-center gap-3 bg-black/60 p-3 rounded-lg border border-white/10 relative z-10 w-full">
            <span className="text-emerald-400 font-mono text-xs flex-1 truncate">{deployedUrl}</span>
            <button className="text-zinc-400 hover:text-white p-1.5 rounded transition-colors hover:bg-white/10">
              <Copy className="w-4 h-4" />
            </button>
            <a href={deployedUrl} target="_blank" rel="noreferrer" className="bg-white text-black px-4 py-1.5 rounded-md text-sm font-medium hover:bg-zinc-200 transition-colors flex items-center gap-1.5">
              Open <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>
      )}
    </div>
  );
}
