import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/90 py-6 px-6 text-xs text-zinc-500">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>© 2026 Raksh. All rights reserved.</p>
        <div className="flex items-center gap-5">
          <Link href="/" className="hover:text-zinc-300 transition-colors">Home</Link>
          <Link href="/nav" className="hover:text-zinc-300 transition-colors">Nav</Link>
          <Link href="/hero" className="hover:text-zinc-300 transition-colors">Hero</Link>
          <Link href="/footer" className="hover:text-zinc-300 transition-colors">Footer</Link>
        </div>
      </div>
    </footer>
  );
}

export default function FooterPage() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-black text-white">
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <div className="max-w-md p-6 rounded-2xl border border-white/10 bg-zinc-950/80 shadow-2xl backdrop-blur-md">
          <span className="px-2.5 py-1 text-xs rounded-full bg-white/10 text-zinc-300 font-mono">
            Route: /footer
          </span>
          <h2 className="text-2xl font-bold mt-4">Footer Component</h2>
          <p className="text-sm text-zinc-400 mt-2">
            This is the dedicated route for the Footer located in <code className="text-xs bg-zinc-800 px-1.5 py-0.5 rounded text-white">app/footer/page.jsx</code>.
          </p>
          <div className="flex justify-center gap-3 mt-6">
            <Link
              href="/"
              className="text-xs font-semibold px-4 py-2 rounded-full bg-white text-black hover:bg-zinc-200 transition-colors"
            >
              Back to Home
            </Link>
            <Link
              href="/hero"
              className="text-xs font-medium px-4 py-2 rounded-full border border-white/20 text-zinc-300 hover:bg-white/10 transition-colors"
            >
              Go to Hero (/hero)
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
