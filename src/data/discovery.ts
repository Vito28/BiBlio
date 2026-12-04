export interface CollectionCategory {
  id: string;
  name: string;
  description: string;
  accent: string;
  bookCount: number;
  readingTime: string;
}

export interface CurationList {
  id: string;
  title: string;
  tagline: string;
  focus: string;
  releases: string[];
}

export interface PromoHighlight {
  id: string;
  title: string;
  summary: string;
  audience: string;
  ctaLabel: string;
  ctaHref: string;
  accent: string;
}

export interface EventSession {
  id: string;
  title: string;
  date: string;
  time: string;
  format: "online" | "offline";
  description: string;
  location?: string;
}

export const collectionCategories: CollectionCategory[] = [
  {
    id: "slow-morning",
    name: "Slow Morning",
    description: "Ritual membaca 20 menit dengan prosa lembut dan catatan refleksi.",
    accent: "var(--color-primary-500)",
    bookCount: 42,
    readingTime: "20-30 menit"
  },
  {
    id: "nocturnal-notes",
    name: "Nocturnal Notes",
    description: "Cerita pendek dan esai untuk menemani malam tanpa distraksi layar.",
    accent: "var(--color-accent-500)",
    bookCount: 36,
    readingTime: "15-25 menit"
  },
  {
    id: "practice-pages",
    name: "Practice Pages",
    description: "Modul praktis untuk mengasah skill dan kebiasaan baru setiap pekan.",
    accent: "var(--color-success)",
    bookCount: 28,
    readingTime: "45-60 menit"
  },
  {
    id: "family-circle",
    name: "Family Circle",
    description: "Pilihan bacaan lintas usia untuk sesi membaca keluarga.",
    accent: "var(--color-warning)",
    bookCount: 31,
    readingTime: "30-40 menit"
  }
];

export const curationLists: CurationList[] = [
  {
    id: "resonant-rituals",
    title: "Resonant Rituals",
    tagline: "3 seri buku yang memadukan praktik harian & jurnal refleksi.",
    focus: "Mindful Routine",
    releases: ["Aurora of Wisdom", "Lantern Labs", "Blueprint Campus"]
  },
  {
    id: "atlas-of-quiet",
    title: "Atlas of Quiet",
    tagline: "Perjalanan literasi ke perpustakaan dan kota yang sunyi.",
    focus: "Travel Memoir",
    releases: ["Maps of Silence", "Coastal Harvest", "Neon Margins"]
  },
  {
    id: "visual-sprints",
    title: "Visual Sprints",
    tagline: "Toolkit thinking visual dan kolaborasi untuk tim hybrid.",
    focus: "Creative Work",
    releases: ["Scribing Clarity", "Blueprint Campus", "Resonant Rituals Workbook"]
  }
];

export const promoHighlights: PromoHighlight[] = [
  {
    id: "pro-pass",
    title: "Biblio Pro Pass",
    summary: "Akses rak digital tanpa batas, audiobook premium, dan kelas Reading Lab.",
    audience: "Profesional & pegiat komunitas",
    ctaLabel: "Aktifkan Pro Pass",
    ctaHref: "/promo/register",
    accent: "var(--color-primary-500)"
  },
  {
    id: "bundle-family",
    title: "Family Bundle",
    summary: "Paket 5 buku fisik + ebook literasi keluarga dengan harga kolektif.",
    audience: "Orang tua & pendidik",
    ctaLabel: "Lihat paket keluarga",
    ctaHref: "/collections",
    accent: "var(--color-accent-500)"
  },
  {
    id: "campus-points",
    title: "Campus Points",
    summary: "Kumpulkan poin dari sesi baca kampus dan tukarkan untuk diskon rak digital.",
    audience: "Mahasiswa & organisasi kampus",
    ctaLabel: "Gabung program kampus",
    ctaHref: "/events",
    accent: "var(--color-success)"
  }
];

export const eventSessions: EventSession[] = [
  {
    id: "reading-lab",
    title: "Reading Lab: Menulis Jurnal Pagi",
    date: "Sabtu, 22 Maret 2025",
    time: "09.00 - 10.30 WIB",
    format: "online",
    description: "Workshop interaktif membangun rutinitas membaca dan menulis jurnal singkat tiap pagi."
  },
  {
    id: "library-trail",
    title: "Library Trail: Jelajah Arsip Kota",
    date: "Minggu, 6 April 2025",
    time: "08.00 - 12.00 WIB",
    format: "offline",
    location: "Perpustakaan Daerah DKI Jakarta",
    description: "Tur kurasi perpustakaan dengan fokus arsip urban dan sesi diskusi bersama kurator."
  },
  {
    id: "story-circle",
    title: "Story Circle: Dongeng Keluarga",
    date: "Sabtu, 12 April 2025",
    time: "16.00 - 17.30 WIB",
    format: "online",
    description: "Sesi mendongeng interaktif untuk keluarga dengan aktivitas illustrasi sederhana."
  }
];
