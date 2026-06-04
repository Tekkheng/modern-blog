import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed top-0 w-full z-50 backdrop-blur-md bg-slate-950/60 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-emerald-400 flex items-center justify-center font-bold text-white shadow-lg shadow-blue-500/20">
            N
          </div>
          <span className="text-xl font-bold tracking-tight">NexusBlog</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <Link href="/" className="hover:text-white transition-colors cursor-pointer">Beranda</Link>
          <Link href="/#artikel" className="hover:text-white transition-colors cursor-pointer">Artikel</Link>
          <Link href="/#newsletter" className="hover:text-white transition-colors cursor-pointer">Tentang</Link>
        </nav>
        <Link 
          href="/#newsletter"
          className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 transition-all text-sm font-semibold backdrop-blur-sm cursor-pointer text-white"
        >
          Langganan
        </Link>
      </div>
    </header>
  );
}
