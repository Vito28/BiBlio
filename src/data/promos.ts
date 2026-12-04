export interface Promo {
  id: string;
  name: string;
  description: string;
  code?: string;
  discountLabel: string;
  validUntil: string;
  perks: string[];
  cta: string;
  illustration: string;
  accent: string;
  audience: "new-user" | "member" | "student" | "community";
}

export const registerPromos: Promo[] = [
  {
    id: "pr-welcome-biblio",
    name: "Biblio Welcome Bundle",
    description: "Diskon besar untuk 3 buku pertama dan akses audiobook premium selama 30 hari.",
    code: "BIBLIOSTART",
    discountLabel: "Diskon 35% + Audiobook 30 hari",
    validUntil: "2025-12-31",
    perks: [
      "Gratis ongkir untuk dua pengiriman pertama.",
      "Voucher Rp30.000 untuk koleksi kurasi editor.",
      "Lencana kolektor digital edisi terbatas."
    ],
    cta: "Mulai Koleksi Perdana",
    illustration: "/images/promos/welcome-bundle.svg",
    accent: "#2d4bc9",
    audience: "new-user"
  },
  {
    id: "pr-student-pro",
    name: "Student Pro Pack",
    description: "Paket hemat untuk pelajar dengan akses jurnal digital & mentor membaca mingguan.",
    code: "STUDYFLOW",
    discountLabel: "Hemat 25% + Kelas Live",
    validUntil: "2025-06-30",
    perks: [
      "Akses kelas virtual Reading Lab selama 6 minggu.",
      "Diskon 20% untuk buku referensi akademik.",
      "Ruang diskusi privat bersama mentor literasi."
    ],
    cta: "Aktifkan Student ID",
    illustration: "/images/promos/student-pack.svg",
    accent: "#f29f5c",
    audience: "student"
  },
  {
    id: "pr-community-market",
    name: "Community Market Day",
    description: "Promo khusus untuk komunitas membaca dan taman baca digital se-Indonesia.",
    discountLabel: "Diskon grosir hingga 40%",
    validUntil: "2025-03-15",
    perks: [
      "Bonus 1 buku katalog komunitas per 10 buku.",
      "Poster digital kampanye membaca.",
      "Konsultasi kurasi koleksi 1 jam."
    ],
    cta: "Daftarkan Komunitasmu",
    illustration: "/images/promos/community-market.svg",
    accent: "#2fbf71",
    audience: "community"
  }
];

export interface LoyaltyTier {
  id: string;
  title: string;
  threshold: number;
  benefits: string[];
  color: string;
}

export const loyaltyTiers: LoyaltyTier[] = [
  {
    id: "lt-inkling",
    title: "Inkling",
    threshold: 0,
    benefits: [
      "Poin membaca 1x per halaman dibaca di aplikasi.",
      "Rekomendasi mingguan dari kurator Biblio."
    ],
    color: "#94a3b8"
  },
  {
    id: "lt-scribe",
    title: "Scribe",
    threshold: 200000,
    benefits: [
      "Diskon 10% untuk rilis eksklusif komunitas.",
      "Undangan sesi meet-the-author daring per kuartal."
    ],
    color: "#2d4bc9"
  },
  {
    id: "lt-illumina",
    title: "Illumina",
    threshold: 500000,
    benefits: [
      "Konsultasi pribadi dengan kurator katalog Biblio.",
      "Kotak kolektor edisi terbatas tiap semester.",
      "Kredit Rp75.000 untuk audiobook premium."
    ],
    color: "#f29f5c"
  }
];
