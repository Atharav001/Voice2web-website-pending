"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const prompts = [
  "Ask to create a dashboard to manage my tasks",
  "Ask to build a personal finance tracker",
  "Ask to generate a landing page for my startup",
  "Ask to design a habit tracking app",
];

export default function TypewriterAnimation() {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(60);
  const [hasExclamation, setHasExclamation] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const handleType = () => {
      const i = loopNum % prompts.length;
      const fullText = prompts[i];

      if (isDeleting) {
        setTypingSpeed(30);
        setText(fullText.substring(0, text.length - 1));
        setHasExclamation(false);
      } else {
        setTypingSpeed(60);
        setText(fullText.substring(0, text.length + 1));
      }

      if (!isDeleting && text === fullText) {
        // Finished typing the current phrase. 
        setHasExclamation(true);
        // Wait, then start deleting
        timer = setTimeout(() => setIsDeleting(true), 2500);
        return;
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
        timer = setTimeout(handleType, 500);
        return;
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  return (
    <div className="flex items-center justify-center h-6 mt-4 opacity-70">
      <span className="font-mono text-sm sm:text-base text-[rgba(252,251,248,0.7)]" style={{ letterSpacing: "-0.01em" }}>
        {text}
        <span className="text-[rgba(252,251,248,0.9)]">{hasExclamation ? "!" : ""}</span>
      </span>
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.8, repeat: Infinity }}
        className="inline-block w-[2px] h-[1.2em] bg-[rgba(252,251,248,0.7)] ml-1 relative top-[1px]"
      />
    </div>
  );
}
