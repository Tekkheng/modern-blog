import Link from "next/link";

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/5 mt-10 text-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-gradient-to-br from-blue-500 to-emerald-400 flex items-center justify-center font-bold text-white text-xs">
            N
          </div>
          <span className="font-semibold text-slate-300">NexusBlog</span>
        </div>
        <p className="text-slate-500 text-sm">
          &copy; 2026 NexusBlog. Dibuat dengan Next.js & Tailwind CSS.
        </p>
        <div className="flex items-center gap-6 text-slate-500">
          <Link href="#" className="hover:text-white transition-colors">Twitter</Link>
          <Link href="#" className="hover:text-white transition-colors">GitHub</Link>
          <Link href="#" className="hover:text-white transition-colors">LinkedIn</Link>
        </div>
      </div>
    </footer>
  );
}
