export interface FormField {
  id: string;
  label: string;
  type: "text" | "email" | "password" | "tel";
  placeholder: string;
  autoComplete?: string;
  helperText?: string;
  required?: boolean;
}

export const signUpFields: FormField[] = [
  {
    id: "fullName",
    label: "Nama Lengkap",
    type: "text",
    placeholder: "Mis. Aulia Rahman",
    autoComplete: "name",
    required: true
  },
  {
    id: "email",
    label: "Email",
    type: "email",
    placeholder: "nama@contoh.com",
    autoComplete: "email",
    required: true
  },
  {
    id: "phone",
    label: "Nomor HP",
    type: "tel",
    placeholder: "08xxxxxxxxxx",
    autoComplete: "tel",
    helperText: "Digunakan untuk pemberitahuan pengiriman",
    required: true
  },
  {
    id: "password",
    label: "Kata Sandi",
    type: "password",
    placeholder: "Minimal 8 karakter",
    autoComplete: "new-password",
    helperText: "Gabungkan huruf, angka, dan simbol",
    required: true
  }
];

export const signInFields: FormField[] = [
  {
    id: "email",
    label: "Email",
    type: "email",
    placeholder: "nama@contoh.com",
    autoComplete: "email",
    required: true
  },
  {
    id: "password",
    label: "Kata Sandi",
    type: "password",
    placeholder: "Masukkan kata sandi",
    autoComplete: "current-password",
    required: true
  }
];

export interface AccountBenefit {
  title: string;
  description: string;
  icon: string;
}

export const accountBenefits: AccountBenefit[] = [
  {
    title: "Rak Biblio Pribadi",
    description: "Koleksi buku favorit tersinkronisasi di semua perangkat, lengkap dengan catatan bacaan.",
    icon: "library"
  },
  {
    title: "Reading Journey",
    description: "Pantau waktu baca, target bulanan, dan dapatkan rekomendasi sesuai kemajuan kamu.",
    icon: "journey"
  },
  {
    title: "Komunitas Penulis",
    description: "Ikut diskusi eksklusif dengan penulis dan komunitas pembaca melalui sesi live mingguan.",
    icon: "community"
  }
];
