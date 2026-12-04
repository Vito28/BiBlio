export interface HighlightCard {
  id: string;
  title: string;
  description: string;
  icon: string;
  href: string;
}

export const highlights: HighlightCard[] = [
  {
    id: "hl-reading-labs",
    title: "Reading Labs Mingguan",
    description: "Kelas daring interaktif yang mempertemukan penulis dan pembaca dalam sesi diskusi bertema.",
    icon: "lab",
    href: "/events/reading-labs"
  },
  {
    id: "hl-curation",
    title: "Kurasi Editor Biblio",
    description: "List buku pilihan yang diperbarui setiap Jumat, dibagi berdasarkan suasana dan durasi baca.",
    icon: "compass",
    href: "/curations"
  },
  {
    id: "hl-digital-shelf",
    title: "Rak Digital Multiformat",
    description: "Simak buku fisik, ebook, dan audiobook dalam satu timeline membaca yang sinkron.",
    icon: "shelf",
    href: "/features/digital-shelf"
  }
];
