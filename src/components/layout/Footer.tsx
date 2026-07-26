export default function Footer() {
  return (
    <footer className="border-t border-glass-border mt-24">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} Scanline. Every analysis runs locally in your browser.
        </p>
        <p className="text-xs text-slate-600 font-mono">No files leave your device.</p>
      </div>
    </footer>
  );
}
