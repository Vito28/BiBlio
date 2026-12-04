export interface FAQItem {
  question: string;
  answer: string;
  category: "pesanan" | "pengiriman" | "keanggotaan" | "teknis";
}

export const faqs: FAQItem[] = [
  {
    question: "Berapa lama proses verifikasi pembayaran saya?",
    answer: "Untuk pembayaran QRIS dan kartu, status pesanan akan diperbarui otomatis dalam 5 menit. Virtual account memerlukan waktu hingga 10 menit, sedangkan transfer manual perlu konfirmasi bukti pembayaran melalui halaman Pesanan.",
    category: "pesanan"
  },
  {
    question: "Apakah saya bisa menggabungkan pesanan fisik dan digital?",
    answer: "Bisa! Buku digital langsung muncul di rak Biblio kamu, sementara buku fisik akan dikirim sesuai estimasi pengiriman yang dipilih. Status keduanya bisa dipantau dari satu halaman.",
    category: "pengiriman"
  },
  {
    question: "Bagaimana cara mengaktifkan ulang langganan Biblio Pro?",
    answer: "Masuk ke akunmu, pilih tab Langganan, lalu tekan Aktifkan Ulang. Sistem akan menampilkan paket pilihan. Setelah pembayaran selesai, semua benefit aktif kembali secara otomatis.",
    category: "keanggotaan"
  },
  {
    question: "Saya tidak bisa mengakses audiobook yang sudah dibeli.",
    answer: "Periksa pembaruan aplikasi Biblio dan pastikan koneksi internet stabil. Jika masih terkendala, hubungi kami melalui live chat dan cantumkan nomor pesanan untuk pengecekan cepat.",
    category: "teknis"
  }
];
