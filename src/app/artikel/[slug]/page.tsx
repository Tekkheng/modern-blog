import { getPostBySlug } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const post = getPostBySlug(resolvedParams.slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-blue-500/30">
      <Navbar />
      
      {/* Article Header */}
      <article className="pt-32 pb-20 px-6 max-w-3xl mx-auto">
        <Link href="/#artikel" className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium transition-colors mb-8">
          &larr; Kembali ke Artikel
        </Link>
        
        <div className="flex items-center gap-3 text-sm text-slate-400 mb-6">
          <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white font-medium">
            {post.category}
          </span>
          <time>{post.date}</time>
          <span className="w-1 h-1 rounded-full bg-slate-600"></span>
          <span>{post.readTime}</span>
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-8 leading-tight">
          {post.title}
        </h1>

        <div className="flex items-center gap-4 mb-12 border-b border-white/10 pb-8">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-white shadow-lg shadow-purple-500/20">
            TR
          </div>
          <div>
            <p className="font-semibold text-white">Tim Redaksi</p>
            <p className="text-sm text-slate-400">Penulis Utama</p>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative w-full h-[400px] md:h-[500px] rounded-3xl overflow-hidden mb-16 shadow-2xl shadow-blue-900/20 border border-white/5">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Article Content */}
        <div className="prose prose-invert prose-lg max-w-none prose-p:text-slate-300 prose-p:leading-relaxed prose-headings:text-white prose-a:text-blue-400 hover:prose-a:text-blue-300">
          {post.content.split('\n').map((paragraph, idx) => (
            <p key={idx} className="mb-6">{paragraph}</p>
          ))}
        </div>
      </article>

      <Footer />
    </main>
  );
}
