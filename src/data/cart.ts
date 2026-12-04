import type { Book } from "./books";

export interface CartItem {
  id: string;
  bookId: string;
  format: Book["formats"][number]["format"];
  quantity: number;
}

export interface DeliveryOption {
  id: string;
  label: string;
  estimate: string;
  price: number;
  currency: string;
  description?: string;
}

export const initialCart: CartItem[] = [
  {
    id: "cart-aurora",
    bookId: "bk-aurora-wisdom",
    format: "Paperback",
    quantity: 1
  },
  {
    id: "cart-maps",
    bookId: "bk-maps-of-silence",
    format: "Ebook",
    quantity: 1
  }
];

export const deliveryOptions: DeliveryOption[] = [
  {
    id: "instant",
    label: "Instant Courier",
    estimate: "1-2 jam",
    price: 35000,
    currency: "IDR",
    description: "Tersedia di area Jabodetabek untuk pemesanan hingga pukul 17.00 WIB."
  },
  {
    id: "same-day",
    label: "Same Day",
    estimate: "Selesai hari ini",
    price: 27000,
    currency: "IDR"
  },
  {
    id: "regular",
    label: "Reguler",
    estimate: "2-4 hari kerja",
    price: 15000,
    currency: "IDR",
    description: "Gratis ongkir untuk transaksi di atas Rp250.000."
  }
];
