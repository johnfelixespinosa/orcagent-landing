const STEPS = [
  {
    number: "1",
    title: "Register",
    command: "/register-agent frontend",
    description:
      "Each Claude Code instance picks a role. Redis tracks availability.",
  },
  {
    number: "2",
    title: "Dispatch",
    command: '/send-task frontend "Build the settings page"',
    description:
      "Main agent writes a markdown task file and injects it into the target terminal via AppleScript.",
  },
  {
    number: "3",
    title: "Complete",
    command: "/task-complete",
    description:
      "Agent signals it is done. Main picks up results and coordinates next steps.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative z-10 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">
          Three steps. Zero magic.
        </h2>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <div key={step.number} className="relative">
              {i < STEPS.length - 1 && (
                <div className="absolute top-12 right-0 hidden h-px w-6 translate-x-full bg-border md:block" />
              )}
              <div className="rounded-lg border border-border bg-surface p-6">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full border border-accent font-mono text-sm font-bold text-accent">
                  {step.number}
                </div>
                <h3 className="mb-2 text-lg font-semibold">{step.title}</h3>
                <code className="mb-3 block rounded bg-background px-3 py-2 font-mono text-sm text-accent">
                  {step.command}
                </code>
                <p className="text-sm leading-relaxed text-text-secondary">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-10 text-center text-sm text-text-secondary">
          Task files are plain markdown. Read them, debug them, version them.
        </p>
      </div>
    </section>
  );
}
