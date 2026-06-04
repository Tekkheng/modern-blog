export interface Post {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  image: string;
  readTime: string;
}

export const posts: Post[] = [
  {
    id: 1,
    slug: "membangun-masa-depan-dengan-ai",
    title: "Membangun Masa Depan dengan AI",
    excerpt: "Bagaimana kecerdasan buatan mengubah cara kita bekerja dan berkreasi di era modern.",
    content: "Kecerdasan Buatan (AI) bukan lagi sekadar konsep fiksi ilmiah, melainkan telah menjadi pendorong utama transformasi digital dalam berbagai industri. Mulai dari kesehatan, keuangan, hingga industri kreatif, AI membuka peluang baru yang belum pernah terbayangkan sebelumnya.\n\nDalam artikel ini, kita akan mengeksplorasi bagaimana alat berbasis AI merevolusi cara manusia bekerja. Otomatisasi tugas-tugas berulang memungkinkan para profesional untuk fokus pada strategi dan inovasi. Di sisi kreatif, AI generatif membantu seniman, penulis, dan desainer untuk mengeksplorasi batas imajinasi mereka.\n\nNamun, di balik semua kemajuan ini, penting untuk tetap memperhatikan etika dan keamanan data. Membangun masa depan dengan AI berarti menciptakan keseimbangan antara inovasi teknologi dan kebijaksanaan manusia.",
    category: "Teknologi",
    date: "24 Mei 2026",
    image: "/tech_blog_1.png",
    readTime: "5 min read",
  },
  {
    id: 2,
    slug: "prinsip-desain-minimalis-2026",
    title: "Prinsip Desain Minimalis 2026",
    excerpt: "Tren desain antarmuka yang mengedepankan estetika bersih, ruang fungsional, dan UX terbaik.",
    content: "Tahun 2026 membawa gelombang baru dalam tren desain UI/UX, di mana prinsip 'Less is More' mencapai tingkat evolusi berikutnya. Desain minimalis tidak lagi hanya tentang menghilangkan elemen yang tidak perlu, tetapi tentang memaksimalkan nilai fungsi setiap piksel di layar.\n\nFokus utamanya adalah pada tipografi yang kuat, tata letak berbasis ruang negatif (negative space), dan mikromosi (micro-interactions) yang memberikan petunjuk kontekstual tanpa mengganggu pengalaman pengguna. Skema warna yang dominan adalah monokromatik dengan semburat warna aksen yang sangat terukur.\n\nDengan memprioritaskan fungsi dan estetika yang bersih, desain minimalis modern memastikan bahwa pengguna dapat menavigasi aplikasi atau situs web dengan lancar, mengurangi kelelahan kognitif, dan memberikan pengalaman digital yang benar-benar memuaskan.",
    category: "Desain UI/UX",
    date: "21 Mei 2026",
    image: "/design_blog_2.png",
    readTime: "4 min read",
  },
  {
    id: 3,
    slug: "work-life-balance-di-era-remote",
    title: "Work-Life Balance di Era Remote",
    excerpt: "Menjaga produktivitas dan kesehatan mental saat bekerja dari mana saja di seluruh dunia.",
    content: "Bekerja jarak jauh (remote work) telah menjadi standar global, namun hal ini membawa tantangan tersendiri: memudarnya batas antara kehidupan profesional dan personal. Ketika kantor Anda adalah ruang tamu Anda, kapan Anda benar-benar 'pulang' dari kerja?\n\nKunci untuk menjaga work-life balance di era remote adalah dengan menciptakan batasan yang tegas. Mulailah dengan mendedikasikan satu area khusus sebagai ruang kerja, dan buatlah rutinitas pagi yang menandakan dimulainya hari kerja, seperti berjalan-jalan singkat atau minum kopi sebelum membuka laptop.\n\nSelain itu, penting untuk mempraktikkan komunikasi asinkron (asynchronous communication) yang efektif dengan tim Anda, serta belajar untuk mematikan notifikasi di luar jam kerja. Menjaga keseimbangan ini bukan hanya tentang produktivitas, tetapi yang paling penting, tentang menjaga kesehatan mental jangka panjang.",
    category: "Gaya Hidup",
    date: "18 Mei 2026",
    image: "/lifestyle_blog_3.png",
    readTime: "6 min read",
  },
];

export function getPosts(): Post[] {
  return posts;
}

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}
