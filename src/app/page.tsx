import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import FeaturedPosts from "@/components/home/FeaturedPosts";
import Newsletter from "@/components/home/Newsletter";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-blue-500/30">
      <Navbar />
      <Hero />
      <FeaturedPosts />
      <Newsletter />
      <Footer />
    </main>
  );
}
