"use client";

import { useState } from "react";

export default function Newsletter() {
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubscribed(true);
    setTimeout(() => setIsSubscribed(false), 4000);
  };

  return (
    <>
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
    </>
  );
}
