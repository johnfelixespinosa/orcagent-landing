const BEFORE_STEPS = [
  "Ask Claude to build the feature",
  "Wait for it to finish...",
  "Ask Claude to write the tests",
  "Wait for it to finish...",
  "Context fills up, restart session",
  "Re-explain everything from scratch",
];

const AFTER_STEPS = [
  "Register 4 agents with specialized roles",
  "Main agent plans and delegates subtasks",
  "Frontend, backend, and test work simultaneously",
  "Completion cascades back to main",
  "Ship the whole feature in one cycle",
];

export default function BeforeAfter() {
  return (
    <section className="relative z-10 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">
          The old way vs. the OrcAgent way
        </h2>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-border bg-surface p-6 opacity-60">
            <div className="mb-4 font-mono text-sm font-bold text-text-secondary">
              Sequential
            </div>
            <ul className="space-y-3">
              {BEFORE_STEPS.map((step, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-sm text-text-secondary"
                >
                  <span className="mt-0.5 font-mono text-xs text-text-secondary">
                    {i + 1}.
                  </span>
                  {step}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-accent/30 bg-surface p-6">
            <div className="mb-4 font-mono text-sm font-bold text-accent">
              OrcAgent
            </div>
            <ul className="space-y-3">
              {AFTER_STEPS.map((step, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-sm text-text-primary"
                >
                  <span className="mt-0.5 font-mono text-xs text-accent">
                    {i + 1}.
                  </span>
                  {step}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-8 text-center text-sm text-text-secondary">
          Same Claude Code usage. A fraction of the wall-clock time.
        </p>
      </div>
    </section>
  );
}
