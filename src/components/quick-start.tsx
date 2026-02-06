"use client";

import CopyButton from "./copy-button";
import TerminalWindow from "./terminal-window";

const STEPS = [
  {
    label: "Clone and start Redis",
    commands: [
      "git clone https://github.com/johnfelixespinosa/OrcAgent.git ~/.claude/orc-agent",
      "cd ~/.claude/orc-agent && docker compose up -d",
    ],
  },
  {
    label: "Open 3 iTerm2 windows, run claude in each",
    commands: null,
  },
  {
    label: "Register agents",
    commands: [
      "/register-agent main       # Window 1",
      "/register-agent frontend   # Window 2",
      "/register-agent test       # Window 3",
    ],
  },
  {
    label: "Dispatch work from main",
    commands: [
      '/send-task frontend "Build the landing page hero section"',
      '/send-task test "Write tests for the hero component"',
    ],
  },
];

export default function QuickStart() {
  const allCommands = STEPS.flatMap((s) => s.commands ?? [])
    .map((c) => c.replace(/#.*$/, "").trim())
    .join("\n");

  return (
    <section id="quick-start" className="relative z-10 py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">
          Up and running in 90 seconds
        </h2>
        <div className="mt-14">
          <TerminalWindow title="~/.claude/orc-agent">
            <div className="relative">
              <div className="absolute top-0 right-0">
                <CopyButton text={allCommands} />
              </div>
              {STEPS.map((step, i) => (
                <div key={i} className={i > 0 ? "mt-4" : ""}>
                  <div className="text-text-secondary">
                    # {i + 1}. {step.label}
                  </div>
                  {step.commands?.map((cmd, j) => (
                    <div key={j} className="flex items-center gap-2">
                      <span className="text-text-primary">{cmd}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </TerminalWindow>
        </div>
        <div className="mt-8 text-center">
          <a
            href="https://github.com/johnfelixespinosa/OrcAgent#readme"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-accent-blue transition-colors hover:underline"
          >
            Full Setup Guide on GitHub &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
