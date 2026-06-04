"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubscribed(true);
    setTimeout(() => setIsSubscribed(false), 4000);
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const posts = [
    {
      id: 1,
      title: "Membangun Masa Depan dengan AI",
      excerpt: "Bagaimana kecerdasan buatan mengubah cara kita bekerja dan berkreasi di era modern.",
      category: "Teknologi",
      date: "24 Mei 2026",
      image: "/tech_blog_1.png",
      readTime: "5 min read",
    },
    {
      id: 2,
      title: "Prinsip Desain Minimalis 2026",
      excerpt: "Tren desain antarmuka yang mengedepankan estetika bersih, ruang fungsional, dan UX terbaik.",
      category: "Desain UI/UX",
      date: "21 Mei 2026",
      image: "/design_blog_2.png",
      readTime: "4 min read",
    },
    {
      id: 3,
      title: "Work-Life Balance di Era Remote",
      excerpt: "Menjaga produktivitas dan kesehatan mental saat bekerja dari mana saja di seluruh dunia.",
      category: "Gaya Hidup",
      date: "18 Mei 2026",
      image: "/lifestyle_blog_3.png",
      readTime: "6 min read",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-blue-500/30">
      {/* Navbar */}
      <header className="fixed top-0 w-full z-50 backdrop-blur-md bg-slate-950/60 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-emerald-400 flex items-center justify-center font-bold text-white shadow-lg shadow-blue-500/20">
              N
            </div>
            <span className="text-xl font-bold tracking-tight">NexusBlog</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-white transition-colors cursor-pointer">Beranda</button>
            <button onClick={() => scrollToSection('artikel')} className="hover:text-white transition-colors cursor-pointer">Artikel</button>
            <button onClick={() => scrollToSection('newsletter')} className="hover:text-white transition-colors cursor-pointer">Tentang</button>
          </nav>
          <button 
            onClick={() => scrollToSection('newsletter')}
            className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 transition-all text-sm font-semibold backdrop-blur-sm cursor-pointer"
          >
            Langganan
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-6 overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/20 rounded-full blur-[120px] opacity-50 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-blue-400 font-medium mb-8 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Memperkenalkan Nexus v2.0
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
            Eksplorasi Ide, <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-emerald-400">
              Inspirasi Masa Depan
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Temukan artikel mendalam tentang teknologi, desain, dan gaya hidup modern. Bergabung dengan ribuan pembaca lainnya.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => scrollToSection('artikel')}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold transition-all shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5 cursor-pointer"
            >
              Mulai Membaca
            </button>
            <button 
              onClick={() => scrollToSection('artikel')}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold transition-all backdrop-blur-sm cursor-pointer"
            >
              Jelajahi Kategori
            </button>
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      <section id="artikel" className="py-24 px-6 relative border-t border-white/5 scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold mb-3">Artikel Pilihan</h2>
              <p className="text-slate-400">Kurasi tulisan terbaik minggu ini.</p>
            </div>
            <Link href="#" className="hidden sm:flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium transition-colors">
              Lihat semua artikel &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <article 
                key={post.id} 
                className="group relative flex flex-col rounded-3xl bg-white/5 border border-white/10 overflow-hidden hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 hover:border-white/20"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/10 text-xs font-medium text-white">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="flex-1 p-8 flex flex-col">
                  <div className="flex items-center gap-3 text-sm text-slate-400 mb-4">
                    <time>{post.date}</time>
                    <span className="w-1 h-1 rounded-full bg-slate-600"></span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white group-hover:text-blue-400 transition-colors">
                    <Link href="#" className="before:absolute before:inset-0">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="text-slate-400 leading-relaxed mb-6 flex-1">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-3 mt-auto pt-6 border-t border-white/5">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500"></div>
                    <span className="text-sm font-medium text-slate-300">Tim Redaksi</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section id="newsletter" className="py-24 px-6 scroll-mt-20">
        <div className="max-w-4xl mx-auto rounded-3xl bg-gradient-to-br from-blue-900/40 to-emerald-900/20 border border-white/10 p-10 md:p-16 text-center relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Dapatkan Update Terbaru</h2>
            <p className="text-slate-400 max-w-xl mx-auto mb-10 text-lg">
              Bergabung dengan 10,000+ pembaca lainnya. Kami mengirimkan artikel terbaik langsung ke inbox Anda setiap minggu.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Alamat email Anda" 
                className="flex-1 px-6 py-4 rounded-full bg-white/5 border border-white/10 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-white placeholder-slate-500 backdrop-blur-sm"
                required
              />
              <button 
                type="submit"
                className="px-8 py-4 rounded-full bg-white text-slate-950 font-bold hover:bg-slate-200 transition-colors cursor-pointer"
              >
                Langganan
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 mt-10">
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

      {/* Toast Notification */}
      <div 
        className={`fixed bottom-8 right-8 bg-emerald-500 text-white px-6 py-4 rounded-2xl shadow-2xl shadow-emerald-500/20 border border-emerald-400/30 flex items-center gap-3 transition-all duration-500 z-50 ${
          isSubscribed ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'
        }`}
      >
        <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div>
          <p className="font-bold">Berhasil Berlangganan!</p>
          <p className="text-sm text-emerald-100">Terima kasih telah bergabung.</p>
        </div>
      </div>
    </main>
  );
}
