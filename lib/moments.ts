// lib/moments.ts
//
// Ini adalah "kotak kenangan" — daftar semua momen yang muncul di halaman utama.
// Untuk menambah momen baru (misalnya Anniversary ke-1), cukup:
//   1. Tambah 1 objek baru di array `moments` di bawah ini.
//   2. Buat folder halaman baru di app/ (contoh: app/anniversary-ke-1/page.tsx).
//   3. Ubah status jadi "active" dan isi `href`-nya.
// Tidak perlu menyentuh halaman lain sama sekali.

export type MomentStatus = "active" | "locked";

export interface Moment {
  slug: string;
  title: string;
  subtitle: string;
  /** Tanggal momen (untuk countdown / urutan). Format: YYYY-MM-DD */
  date: string;
  href: string;
  status: MomentStatus;
  /** Emoji kecil sebagai aksen di kartu */
  emoji: string;
}

export const girlfriendName = "Kerianti";
export const nickname = "Sayang";

export const moments: Moment[] = [
  {
    slug: "ulang-tahun-ke-17",
    title: "Ulang Tahun ke-17",
    subtitle: "Untuk Kerianti, dari yang selalu sayang",
    date: "2026-11-17",
    href: "/ulang-tahun-ke-17",
    status: "active",
    emoji: "🎂",
  },
  {
    slug: "anniversary-ke-1",
    title: "Anniversary ke-1",
    subtitle: "Akan Segera Hadir",
    date: "2027-03-01", // TODO: ganti dengan tanggal jadian asli kalian
    href: "/anniversary-ke-1",
    status: "locked",
    emoji: "💌",
  },
];
