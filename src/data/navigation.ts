export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface NavSection {
  id: string;
  label: string;
  links: NavLink[];
}

export const primaryNav: NavLink[] = [
  { label: "Beranda", href: "/" },
  { label: "Koleksi", href: "/collections" },
  { label: "Kurasi Editor", href: "/curations" },
  { label: "Promo", href: "/promo" },
  { label: "Event", href: "/events" },
  { label: "Pembayaran", href: "/payment" },
  { label: "Keranjang", href: "/cart" }
];

export const categoryNav: NavSection[] = [
  {
    id: "fiction",
    label: "Fiksi",
    links: [
      { label: "Fiksi Kontemporer", href: "/categories/fiksi-kontemporer" },
      { label: "Fantasi & Sains", href: "/categories/fantasi" },
      { label: "Misteri", href: "/categories/misteri" },
      { label: "Klasik", href: "/categories/klasik" }
    ]
  },
  {
    id: "nonfiction",
    label: "Non-Fiksi",
    links: [
      { label: "Pengembangan Diri", href: "/categories/pengembangan-diri" },
      { label: "Bisnis & Produktivitas", href: "/categories/bisnis" },
      { label: "Catatan Perjalanan", href: "/categories/travel" },
      { label: "Kuliner", href: "/categories/kuliner" }
    ]
  },
  {
    id: "young-reader",
    label: "Pembaca Muda",
    links: [
      { label: "Anak 8-12 Tahun", href: "/categories/anak" },
      { label: "Remaja", href: "/categories/remaja" },
      { label: "Komik & Grafis", href: "/categories/komik" }
    ]
  }
];

export const footerNavigation: NavSection[] = [
  {
    id: "shop",
    label: "Belanja",
    links: [
      { label: "Semua Buku", href: "/collections" },
      { label: "Pre-order", href: "/collections/preorder" },
      { label: "Gift Card", href: "/gift-card" }
    ]
  },
  {
    id: "company",
    label: "Tentang Biblio",
    links: [
      { label: "Cerita Kami", href: "/about" },
      { label: "Karier", href: "/careers" },
      { label: "Press Kit", href: "/press-kit" }
    ]
  },
  {
    id: "support",
    label: "Bantuan",
    links: [
      { label: "Pusat Bantuan", href: "/support" },
      { label: "Kebijakan Privasi", href: "/privacy" },
      { label: "Syarat & Ketentuan", href: "/terms" }
    ]
  }
];
