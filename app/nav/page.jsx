import Link from "next/link";

export function Nav() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-black/75 border-b border-white/10 text-white">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-zinc-700 to-zinc-900 border border-white/20 flex items-center justify-center text-white font-black text-sm shadow-md">
            R
          </div>
          <span className="font-bold tracking-wider text-base uppercase text-white">Raksh</span>
        </Link>

        <nav className="flex items-center gap-4 sm:gap-6 text-sm font-medium text-zinc-400">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <Link href="/nav" className="text-white font-semibold transition-colors">Nav</Link>
          <Link href="/hero" className="hover:text-white transition-colors">Hero</Link>
          <Link href="/footer" className="hover:text-white transition-colors">Footer</Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/hero"
            className="inline-flex items-center justify-center rounded-full bg-white hover:bg-zinc-200 text-black text-xs sm:text-sm font-semibold px-4 py-2 transition-all shadow-sm"
          >
            Ascension
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function NavPage() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-black text-white">
      <Nav />
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-16 text-center">
        <div className="max-w-md p-6 rounded-2xl border border-white/10 bg-zinc-950/80 shadow-2xl backdrop-blur-md">
          <span className="px-2.5 py-1 text-xs rounded-full bg-white/10 text-zinc-300 font-mono">
            Route: /nav
          </span>
          <h2 className="text-2xl font-bold mt-4">Navigation Component</h2>
          <p className="text-sm text-zinc-400 mt-2">
            This is the dedicated route for the Navigation bar located in <code className="text-xs bg-zinc-800 px-1.5 py-0.5 rounded text-white">app/nav/page.jsx</code>.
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
      </main>
    </div>
  );
}
