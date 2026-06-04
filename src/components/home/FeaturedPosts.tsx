import Image from "next/image";
import Link from "next/link";
import { getPosts } from "@/lib/data";

export default function FeaturedPosts() {
  const posts = getPosts();

  return (
    <section id="artikel" className="py-24 px-6 relative border-t border-white/5 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold mb-3">Artikel Pilihan</h2>
            <p className="text-slate-400">Kurasi tulisan terbaik minggu ini.</p>
          </div>
          <Link href="/#artikel" className="hidden sm:flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium transition-colors">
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
                  <Link href={`/artikel/${post.slug}`} className="before:absolute before:inset-0">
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
  );
}
