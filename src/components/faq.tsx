"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    question: "Does this work on Linux/Windows?",
    answer:
      "macOS-only currently (AppleScript + iTerm2). Linux via tmux is on the roadmap.",
  },
  {
    question: "How many agents can I run?",
    answer:
      "As many as your machine handles. Tested with 6 on M-series Macs.",
  },
  {
    question: "Does this cost extra?",
    answer:
      "OrcAgent is free and open source. Claude Code usage is billed normally.",
  },
  {
    question: "Why Redis?",
    answer:
      "Real-time coordination + atomic state updates. Runs locally via Docker, no cloud dependency.",
  },
  {
    question: "Can agents talk to each other directly?",
    answer:
      "Yes. Any agent can /send-task to any other. Main is a convention, not a requirement.",
  },
  {
    question: "What if an agent crashes?",
    answer:
      "Redis tracks state. Restart, re-register, continue.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="relative z-10 py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">
          Frequently asked questions
        </h2>
        <div className="mt-14 divide-y divide-border">
          {FAQS.map((faq, i) => (
            <div key={i}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full cursor-pointer items-center justify-between py-5 text-left"
              >
                <span className="text-sm font-medium text-text-primary">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-text-secondary transition-transform ${
                    open === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-200 ${
                  open === i ? "max-h-40 pb-5" : "max-h-0"
                }`}
              >
                <p className="text-sm leading-relaxed text-text-secondary">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
