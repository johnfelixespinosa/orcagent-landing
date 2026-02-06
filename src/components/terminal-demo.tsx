"use client";

import { useEffect, useState } from "react";
import TerminalWindow from "./terminal-window";

interface Line {
  text: string;
  type: "command" | "response" | "result";
  delay: number;
}

const LINES: Line[] = [
  { text: "$ /register-agent main", type: "command", delay: 0 },
  { text: "> Agent registered: main", type: "response", delay: 800 },
  { text: "", type: "response", delay: 400 },
  {
    text: '$ /send-task frontend "Build the login form with Tailwind"',
    type: "command",
    delay: 600,
  },
  { text: "> Task dispatched to frontend", type: "response", delay: 800 },
  { text: "", type: "response", delay: 400 },
  {
    text: '$ /send-task test "Write integration tests for auth flow"',
    type: "command",
    delay: 600,
  },
  { text: "> Task dispatched to test", type: "response", delay: 800 },
  { text: "", type: "response", delay: 1200 },
  {
    text: "[frontend] Task complete. Login form ready.",
    type: "result",
    delay: 600,
  },
  {
    text: "[test] Task complete. 12 tests passing.",
    type: "result",
    delay: 800,
  },
];

export default function TerminalDemo() {
  const [visibleLines, setVisibleLines] = useState(0);
  const [typingIndex, setTypingIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");

  useEffect(() => {
    if (visibleLines >= LINES.length) {
      const timeout = setTimeout(() => {
        setVisibleLines(0);
        setTypingIndex(0);
        setCurrentText("");
      }, 4000);
      return () => clearTimeout(timeout);
    }

    const line = LINES[visibleLines];

    if (line.type === "command" && typingIndex < line.text.length) {
      const charDelay = 30 + Math.random() * 20;
      const timeout = setTimeout(() => {
        setCurrentText(line.text.slice(0, typingIndex + 1));
        setTypingIndex(typingIndex + 1);
      }, charDelay);
      return () => clearTimeout(timeout);
    }

    const delay =
      line.type === "command" && typingIndex === 0 ? line.delay : line.delay;
    const timeout = setTimeout(() => {
      if (line.type === "command") {
        setCurrentText("");
        setTypingIndex(0);
      }
      setVisibleLines(visibleLines + 1);
      setCurrentText("");
      setTypingIndex(0);
    }, delay);
    return () => clearTimeout(timeout);
  }, [visibleLines, typingIndex]);

  const colorForType = (type: Line["type"]) => {
    switch (type) {
      case "command":
        return "text-text-primary";
      case "response":
        return "text-accent";
      case "result":
        return "text-accent-blue";
    }
  };

  return (
    <div className="w-full">
      <TerminalWindow title="orc-agent — main">
        <div className="min-h-[240px]">
          {LINES.slice(0, visibleLines).map((line, i) => (
            <div key={i} className={`${colorForType(line.type)} min-h-[1.5em]`}>
              {line.text}
            </div>
          ))}
          {visibleLines < LINES.length && currentText && (
            <div className={colorForType(LINES[visibleLines].type)}>
              {currentText}
              <span className="animate-pulse">|</span>
            </div>
          )}
        </div>
      </TerminalWindow>
    </div>
  );
}
