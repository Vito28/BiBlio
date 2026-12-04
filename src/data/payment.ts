export interface PaymentMethod {
  id: string;
  label: string;
  description: string;
  icon: string;
  processingTime: string;
  fees: string;
}

export interface PaymentStep {
  id: string;
  title: string;
  detail: string;
}

export const paymentMethods: PaymentMethod[] = [
  {
    id: "virtual-account",
    label: "Virtual Account Bank",
    description: "Dapatkan nomor VA otomatis dari bank pilihanmu. Pembayaran terkonfirmasi kurang dari 5 menit.",
    icon: "bank",
    processingTime: "< 5 menit",
    fees: "Gratis"
  },
  {
    id: "qris",
    label: "QRIS",
    description: "Scan kode QR dari aplikasi pembayaran apapun. Dukungan e-wallet dan mobile banking.",
    icon: "qris",
    processingTime: "Instan",
    fees: "Gratis"
  },
  {
    id: "credit-card",
    label: "Kartu Kredit / Debit",
    description: "Pembayaran aman dengan 3D Secure. Tersedia cicilan 0% hingga 6 bulan.",
    icon: "card",
    processingTime: "Instan",
    fees: "Biaya layanan 1.8%"
  },
  {
    id: "paylater",
    label: "Biblio PayLater",
    description: "Nikmati fleksibilitas pembayaran hingga 30 hari dengan bunga rendah.",
    icon: "wallet",
    processingTime: "Instan",
    fees: "Bunga mulai 1.5% per bulan"
  }
];

export const paymentSteps: PaymentStep[] = [
  {
    id: "select",
    title: "Pilih Metode",
    detail: "Bandingkan estimasi biaya dan waktu proses, lalu pilih metode yang paling nyaman."
  },
  {
    id: "confirm",
    title: "Konfirmasi Detail",
    detail: "Pastikan alamat pengiriman dan item pesanan sudah sesuai sebelum melakukan pembayaran."
  },
  {
    id: "complete",
    title: "Selesaikan Pembayaran",
    detail: "Ikuti instruksi tiap metode. Kamu akan menerima email konfirmasi otomatis setelah pembayaran diterima."
  }
];
