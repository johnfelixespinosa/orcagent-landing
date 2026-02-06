import { Github } from "lucide-react";

export default function Nav() {
  return (
    <nav className="fixed top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="font-mono text-lg font-bold text-accent">
          {">_ OrcAgent"}
        </a>
        <div className="flex items-center gap-6">
          <a
            href="#how-it-works"
            className="hidden text-sm text-text-secondary transition-colors hover:text-text-primary sm:block"
          >
            How It Works
          </a>
          <a
            href="#features"
            className="hidden text-sm text-text-secondary transition-colors hover:text-text-primary sm:block"
          >
            Features
          </a>
          <a
            href="#quick-start"
            className="hidden text-sm text-text-secondary transition-colors hover:text-text-primary sm:block"
          >
            Get Started
          </a>
          <a
            href="https://github.com/johnfelixespinosa/OrcAgent"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-secondary transition-colors hover:text-text-primary"
            aria-label="GitHub"
          >
            <Github className="h-5 w-5" />
          </a>
        </div>
      </div>
    </nav>
  );
}
