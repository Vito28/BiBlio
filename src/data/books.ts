export type InventoryStatus = "in-stock" | "limited" | "pre-order" | "sold-out";

export interface BookFormat {
  format: "Ebook" | "Audiobook" | "Paperback" | "Hardcover";
  price: number;
  currency: string;
  inventory: InventoryStatus;
}

export interface Book {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  author: string;
  publisher: string;
  price: number;
  currency: string;
  oldPrice?: number;
  rating: number;
  reviewCount: number;
  cover: string;
  heroImage?: string;
  categories: string[];
  tags: string[];
  description: string;
  highlights: string[];
  formats: BookFormat[];
  pages: number;
  releaseDate: string;
  language: string;
  inventory: InventoryStatus;
  sampleUrl?: string;
}

const catalogue: Book[] = [
  {
    id: "bk-aurora-wisdom",
    slug: "aurora-of-wisdom",
    title: "Aurora of Wisdom",
    subtitle: "Merayakan Pagi Dengan 30 Menit Membaca",
    author: "Saskia Mahendra",
    publisher: "Biblio House",
    price: 129000,
    oldPrice: 159000,
    currency: "IDR",
    rating: 4.8,
    reviewCount: 1240,
    cover: "/images/books/aurora-of-wisdom.webp",
    categories: ["Pengembangan Diri", "Inspirasi"],
    tags: ["routine", "mindfulness", "habits"],
    description:
      "Aurora of Wisdom menghadirkan panduan praktis untuk membangun kebiasaan membaca yang konsisten tanpa terasa berat. Dengan pendekatan yang hangat, latihan refleksi, dan rekomendasi harian, buku ini membantu pembaca menciptakan pagi yang lebih fokus dan bermakna.",
    highlights: [
      "Rencana membaca 30 menit per hari yang mudah diikuti.",
      "Checklist refleksi mingguan untuk memantau kebiasaan.",
      "Kurasi 90 judul lintas genre yang memperkaya perspektif."
    ],
    formats: [
      { format: "Paperback", price: 129000, currency: "IDR", inventory: "limited" },
      { format: "Ebook", price: 98000, currency: "IDR", inventory: "in-stock" }
    ],
    pages: 288,
    releaseDate: "2024-11-21",
    language: "id",
    inventory: "limited"
  },
  {
    id: "bk-maps-of-silence",
    slug: "maps-of-silence",
    title: "Maps of Silence",
    subtitle: "Catatan Perjalanan di Perpustakaan Dunia",
    author: "Ambar Prasetyo",
    publisher: "Voyage Press",
    price: 165000,
    currency: "IDR",
    rating: 4.7,
    reviewCount: 876,
    cover: "/images/books/maps-of-silence.webp",
    categories: ["Travel", "Memoar"],
    tags: ["library", "world-literature", "travelogue"],
    description:
      "Maps of Silence adalah kisah perjalanan seorang pustakawan yang mengunjungi perpustakaan-perpustakaan unik di seluruh dunia. Dibalut narasi puitis, pembaca diajak menyelami aroma buku tua Firenze hingga arsip digital di Reykjavik.",
    highlights: [
      "Menampilkan foto dokumenter eksklusif dari 18 negara.",
      "Termasuk panduan singkat wisata literasi di Asia Tenggara.",
      "Rekomendasi buku lokal dari masing-masing perpustakaan."
    ],
    formats: [
      { format: "Hardcover", price: 199000, currency: "IDR", inventory: "limited" },
      { format: "Ebook", price: 129000, currency: "IDR", inventory: "in-stock" }
    ],
    pages: 352,
    releaseDate: "2023-08-15",
    language: "id",
    inventory: "in-stock"
  },
  {
    id: "bk-scribing-clarity",
    slug: "scribing-clarity",
    title: "Scribing Clarity",
    subtitle: "Workshop Visual Thinking Untuk Tim Modern",
    author: "Nadia Wicaksono",
    publisher: "Inkflow Studio",
    price: 189000,
    oldPrice: 215000,
    currency: "IDR",
    rating: 4.9,
    reviewCount: 532,
    cover: "/images/books/scribing-clarity.webp",
    categories: ["Bisnis", "Desain"],
    tags: ["visual-notes", "facilitation", "teamwork"],
    description:
      "Dirancang untuk fasilitator, product manager, dan pendidik, Scribing Clarity memecah konsep visual thinking menjadi sesi-sesi workshop terstruktur. Dilengkapi template siap pakai, buku ini mempercepat kolaborasi tim dalam merekam ide.",
    highlights: [
      "40 template papan tulis yang dapat diunduh.",
      "Panduan hybrid workshop untuk tim remote.",
      "Studi kasus nyata dari perusahaan teknologi dan komunitas."
    ],
    formats: [
      { format: "Paperback", price: 189000, currency: "IDR", inventory: "in-stock" },
      { format: "Ebook", price: 149000, currency: "IDR", inventory: "in-stock" }
    ],
    pages: 264,
    releaseDate: "2024-04-09",
    language: "id",
    inventory: "in-stock"
  },
  {
    id: "bk-coastal-harvest",
    slug: "coastal-harvest",
    title: "Coastal Harvest",
    subtitle: "Cerita dan Resep Dari Dapur Pinggir Pantai",
    author: "Putri Larasati",
    publisher: "Salt & Sage",
    price: 210000,
    currency: "IDR",
    rating: 4.6,
    reviewCount: 342,
    cover: "/images/books/coastal-harvest.webp",
    categories: ["Kuliner", "Life & Style"],
    tags: ["seasonal", "seafood", "stories"],
    description:
      "Lebih dari sekadar buku resep, Coastal Harvest mengikat kisah keluarga nelayan dengan hidangan laut segar Nusantara. Setiap bab memadukan catatan perjalanan, teknik memasak, dan pelestarian bahan lokal.",
    highlights: [
      "35 resep berbasis bahan musiman dari pesisir Indonesia.",
      "Tip memilih bahan segar langsung dari nelayan.",
      "Playlist tematik untuk menemani sesi memasak."
    ],
    formats: [
      { format: "Hardcover", price: 210000, currency: "IDR", inventory: "limited" },
      { format: "Ebook", price: 155000, currency: "IDR", inventory: "in-stock" }
    ],
    pages: 296,
    releaseDate: "2022-12-02",
    language: "id",
    inventory: "limited"
  },
  {
    id: "bk-neon-margins",
    slug: "neon-margins",
    title: "Neon Margins",
    subtitle: "Antologi Cerita Pendek Kota-Kota Asia",
    author: "Kurator: Lintang Apsari",
    publisher: "Parallax Fiction",
    price: 145000,
    currency: "IDR",
    rating: 4.5,
    reviewCount: 628,
    cover: "/images/books/neon-margins.webp",
    categories: ["Fiksi", "Antologi"],
    tags: ["short-stories", "asia", "urban"],
    description:
      "Neon Margins mengumpulkan 18 cerita pendek penulis muda dari Jakarta, Hanoi, hingga Busan. Terang neon, pasar malam, dan lorong-lorong kota menjadi latar cerita yang menggali batas antara tradisi dan modernitas.",
    highlights: [
      "Setiap cerita disertai ilustrasi eksklusif.",
      "Audio companion untuk tiga cerita pilihan.",
      "Catatan penulis tentang proses kreatif."
    ],
    formats: [
      { format: "Paperback", price: 145000, currency: "IDR", inventory: "in-stock" },
      { format: "Audiobook", price: 125000, currency: "IDR", inventory: "pre-order" }
    ],
    pages: 384,
    releaseDate: "2023-05-30",
    language: "id",
    inventory: "in-stock"
  },
  {
    id: "bk-blueprint-campus",
    slug: "blueprint-campus",
    title: "Blueprint Campus",
    subtitle: "Panduan Merancang Ruang Belajar Adaptif",
    author: "Rama Ginting",
    publisher: "Studio Civitas",
    price: 172000,
    currency: "IDR",
    rating: 4.3,
    reviewCount: 274,
    cover: "/images/books/blueprint-campus.webp",
    categories: ["Arsitektur", "Pendidikan"],
    tags: ["learning-space", "architecture", "community"],
    description:
      "Buku ini menafsirkan kembali fungsi kampus sebagai ekosistem belajar terbuka. Menggabungkan studi kasus universitas regional, modul ini menyajikan blueprint modular yang mudah disesuaikan untuk sekolah dan co-working.",
    highlights: [
      "Blueprint modular dengan estimasi anggaran.",
      "Checklist audit ruang belajar yang siap pakai.",
      "Wawancara dengan arsitek dan pegiat komunitas."
    ],
    formats: [
      { format: "Paperback", price: 172000, currency: "IDR", inventory: "limited" },
      { format: "Ebook", price: 138000, currency: "IDR", inventory: "in-stock" }
    ],
    pages: 248,
    releaseDate: "2021-09-12",
    language: "id",
    inventory: "limited"
  },
  {
    id: "bk-lantern-labs",
    slug: "lantern-labs",
    title: "Lantern Labs",
    subtitle: "Eksperimen Membaca Untuk Anak Digital Native",
    author: "Nadya Nur Azizah",
    publisher: "Spring Ink",
    price: 119000,
    currency: "IDR",
    rating: 4.9,
    reviewCount: 1453,
    cover: "/images/books/lantern-labs.webp",
    categories: ["Pendidikan", "Parenting"],
    tags: ["literacy", "family", "activity"],
    description:
      "Lantern Labs menyediakan 40 aktivitas membaca berbasis proyek yang dirancang untuk anak usia 8-14 tahun. Setiap eksperimen menggabungkan teknologi, literasi digital, dan kreativitas agar anak tetap terpikat pada buku fisik.",
    highlights: [
      "Kode QR untuk mengunduh lembar aktivitas dan audio storytelling.",
      "Saran durasi dan tingkat kesulitan tiap eksperimen.",
      "Tips pendampingan bagi orang tua dan guru."
    ],
    formats: [
      { format: "Paperback", price: 119000, currency: "IDR", inventory: "in-stock" },
      { format: "Ebook", price: 89000, currency: "IDR", inventory: "in-stock" }
    ],
    pages: 216,
    releaseDate: "2024-01-18",
    language: "id",
    inventory: "in-stock"
  }
];

const bookIndex = new Map(catalogue.map((book) => [book.slug, book]));

export const featuredBooks = catalogue.slice(0, 4);
export const newArrivals = catalogue.filter((book) => Number(book.releaseDate.slice(0, 4)) >= 2023);
export const curatedForYou = catalogue.filter((book) => book.rating >= 4.7);

export function getBookBySlug(slug: string): Book | undefined {
  return bookIndex.get(slug);
}

export function getRelatedBooks(slug: string, limit = 4): Book[] {
  const current = getBookBySlug(slug);
  if (!current) return featuredBooks.slice(0, limit);

  const related = catalogue.filter(
    (book) =>
      book.slug !== slug &&
      book.categories.some((category) => current.categories.includes(category))
  );

  return related.length >= limit
    ? related.slice(0, limit)
    : [...related, ...catalogue.filter((book) => book.slug !== slug)].slice(0, limit);
}

export const allBooks = catalogue;
