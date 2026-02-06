import { Check } from "lucide-react";

const FEATURES = [
  "Redis-backed state — agents survive terminal restarts",
  "Markdown task files — human-readable, git-friendly",
  "AppleScript injection — zero clipboard pollution",
  "Role-based routing — tasks go to the right agent",
  "Inspect task queue in Finder at /tmp/orc-agent/",
  "Works with any Claude Code project — no config needed",
  "Docker Compose setup — one command for Redis",
  "Open source — MIT licensed, fork and extend",
];

export default function FeaturesList() {
  return (
    <section id="features" className="relative z-10 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">
          Built for how you actually work
        </h2>
        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {FEATURES.map((feature) => (
            <div key={feature} className="flex items-start gap-3">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              <span className="text-sm leading-relaxed text-text-primary">
                {feature}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
