import CopyButton from "./copy-button";
import TerminalDemo from "./terminal-demo";

const INSTALL_CMD =
  "git clone https://github.com/johnfelixespinosa/OrcAgent.git ~/.claude/orc-agent";

const PREREQS = ["macOS", "iTerm2", "Docker", "Claude Code CLI"];

export default function Hero() {
  return (
    <section className="relative z-10 mx-auto max-w-6xl px-6 pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col justify-center">
          <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
            Stop waiting on one agent.
            <br />
            <span className="text-accent">Run five in parallel.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-text-secondary">
            OrcAgent coordinates multiple Claude Code instances across iTerm2
            windows — each with a specialized role. Assign tasks, work in
            parallel, ship faster.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <div className="flex max-w-full items-center gap-2 overflow-x-auto rounded-lg border border-border bg-surface px-4 py-2.5 font-mono text-xs sm:text-sm">
              <span className="shrink-0 text-text-secondary">$</span>
              <span className="whitespace-nowrap text-text-primary">{INSTALL_CMD}</span>
              <CopyButton text={INSTALL_CMD} className="shrink-0" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-3">
            <a
              href="#how-it-works"
              className="rounded-lg border border-border px-5 py-2.5 text-sm text-text-secondary transition-colors hover:border-text-secondary hover:text-text-primary"
            >
              See How It Works
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {PREREQS.map((prereq) => (
              <span
                key={prereq}
                className="rounded-md bg-surface px-3 py-1 font-mono text-xs text-text-secondary"
              >
                {prereq}
              </span>
            ))}
          </div>
        </div>
        <div className="flex items-center">
          <TerminalDemo />
        </div>
      </div>
    </section>
  );
}
