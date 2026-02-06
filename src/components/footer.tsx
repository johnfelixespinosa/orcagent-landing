export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-border py-8">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-6 text-sm text-text-secondary">
        <span>OrcAgent</span>
        <span>&middot;</span>
        <span>Open Source</span>
        <span>&middot;</span>
        <a
          href="https://github.com/johnfelixespinosa/OrcAgent"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-text-primary"
        >
          GitHub
        </a>
        <span>&middot;</span>
        <span>MIT License</span>
      </div>
    </footer>
  );
}
