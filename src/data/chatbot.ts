export interface ChatTopic {
  id: string;
  label: string;
  prompt: string;
  icon: string;
}

export interface QuickReply {
  id: string;
  label: string;
  followUp: string;
}

export const chatTopics: ChatTopic[] = [
  {
    id: "order-tracking",
    label: "Lacak Pesanan",
    prompt: "Bantu saya cek status pengiriman buku saya.",
    icon: "track"
  },
  {
    id: "book-recommendation",
    label: "Rekomendasi Buku",
    prompt: "Rekomendasi buku pengembangan diri untuk 30 hari baca rutin.",
    icon: "spark"
  },
  {
    id: "membership",
    label: "Keanggotaan",
    prompt: "Butuh informasi benefit Biblio Pro.",
    icon: "membership"
  },
  {
    id: "technical-support",
    label: "Bantuan Teknis",
    prompt: "Saya tidak bisa memutar audiobook yang baru dibeli.",
    icon: "support"
  }
];

export const quickReplies: QuickReply[] = [
  { id: "qr-1", label: "Saya butuh faktur pembelian", followUp: "Bagaimana cara mengunduh faktur terbaru?" },
  { id: "qr-2", label: "Kode promo tidak berfungsi", followUp: "Kode promo saya muncul invalid, apa yang harus saya lakukan?" },
  { id: "qr-3", label: "Buku fisik rusak", followUp: "Saya menerima buku rusak, bisa dibantu untuk retur?" }
];
