const ROLES = [
  {
    name: "main",
    description: "Plans and delegates",
    example: '"Break this feature into subtasks"',
  },
  {
    name: "frontend",
    description: "UI components and pages",
    example: '"Create the dashboard with Tailwind"',
  },
  {
    name: "backend",
    description: "API, models, business logic",
    example: '"Add the REST endpoint for preferences"',
  },
  {
    name: "test",
    description: "Writes and runs tests",
    example: '"Write integration tests for auth"',
  },
  {
    name: "research",
    description: "Reads docs, gathers context",
    example: '"How does Stripe handle webhooks?"',
  },
  {
    name: "reviewer",
    description: "Reviews code from other agents",
    example: '"Review the PR diff and flag issues"',
  },
];

export default function RolesGrid() {
  return (
    <section className="relative z-10 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">
          Assign roles. Divide work. Ship in parallel.
        </h2>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ROLES.map((role) => (
            <div
              key={role.name}
              className="rounded-lg border border-border bg-surface p-5"
            >
              <div className="mb-2 font-mono text-sm font-bold text-accent">
                {role.name}
              </div>
              <p className="mb-3 text-sm text-text-primary">
                {role.description}
              </p>
              <p className="font-mono text-xs text-text-secondary">
                {role.example}
              </p>
            </div>
          ))}
          <div className="flex items-center justify-center rounded-lg border border-dashed border-border p-5">
            <div className="text-center">
              <div className="mb-1 font-mono text-sm font-bold text-text-secondary">
                + Custom roles
              </div>
              <p className="text-xs text-text-secondary">
                Define your own with any role name.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
