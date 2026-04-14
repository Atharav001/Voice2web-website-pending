"use client";
import { useEffect, useState } from "react";

export default function StreamingText({
  text,
  speed = 20,
  className = "",
}: {
  text: string;
  speed?: number;
  className?: string;
}) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    setDisplayed("");
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i));
      i++;
      if (i > text.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return (
    <div className={`font-mono text-sm whitespace-pre-wrap leading-relaxed relative z-10 ${className}`}>
      <span className="text-emerald-400">{displayed}</span>
      <span className="text-blue-400 animate-pulse ml-0.5">█</span>
    </div>
  );
}
