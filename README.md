# Website Kenangan untuk Kerianti 🐾

Website Next.js + TypeScript + Tailwind, temanya pink modern dengan sentuhan kucing
(bukan bunga). Dibuat supaya bisa terus ditambah momen baru tanpa bongkar halaman lama.

## Struktur

```
app/
  page.tsx                 -> halaman utama ("kotak kenangan", berisi kartu-kartu momen)
  ulang-tahun-ke-17/page.tsx -> halaman ulang tahun ke-17
lib/
  moments.ts               -> daftar semua momen (INI PUSATNYA)
components/
  MomentCard.tsx            -> kartu momen di halaman utama
  Countdown.tsx              -> hitung mundur
  GiftReveal.tsx             -> tombol "buka pesan" + efek confetti
  PhotoGallery.tsx           -> galeri foto gaya scrapbook
  PawPrints.tsx / CatMascot.tsx -> elemen dekoratif kucing
public/photos/
  photo-1.jpg ... photo-8.jpg -> GANTI dengan foto asli Kerianti (nama file sama persis)
```

## 1. Ganti foto

Tinggal timpa file di `public/photos/photo-1.jpg` sampai `photo-8.jpg` dengan foto asli
(format jpg/png, nama file boleh diganti asal disesuaikan juga di
`app/ulang-tahun-ke-17/page.tsx` pada bagian `const photos = [...]`).
Kamu juga bisa isi teks `caption` di situ kalau mau ada keterangan di bawah tiap foto.

## 2. Edit pesan ulang tahun

Buka `app/ulang-tahun-ke-17/page.tsx`, cari variabel `const message = \`...\`` di bagian
atas file, dan tulis ulang sesukamu.

## 3. Menambah momen baru (misalnya "Anniversary ke-1")

Ini bagian paling penting biar website bisa terus berkembang:

1. Buka `lib/moments.ts`, ubah entri `anniversary-ke-1` yang statusnya masih `"locked"`:
   - ubah `status` jadi `"active"`
   - isi `date` dengan tanggal jadian kalian yang sebenarnya
2. Buat folder halaman baru: `app/anniversary-ke-1/page.tsx`. Paling gampang, copy dari
   `app/ulang-tahun-ke-17/page.tsx` lalu ganti judul, pesan, dan foto-fotonya.
3. Simpan, deploy ulang (kalau sudah tersambung ke Vercel, ini otomatis setiap kamu push
   ke GitHub).

Untuk momen berikutnya lagi (ulang tahun ke-18, dst), tinggal ulangi pola yang sama:
tambah 1 entri baru di `moments.ts` + 1 folder halaman baru. Halaman lain tidak perlu
disentuh sama sekali.

## Menjalankan di komputer sendiri

```bash
npm install
npm run dev
```

Buka http://localhost:3000

## Deploy ke Vercel (pakai domain yang sudah kamu beli)

1. Push folder ini ke repository GitHub (bisa private).
2. Buka https://vercel.com -> New Project -> import repo tadi. Vercel otomatis
   mengenali ini project Next.js, tidak perlu setting tambahan.
3. Setelah deploy pertama berhasil, buka Project -> Settings -> Domains, lalu
   tambahkan domain yang sudah kamu beli dan ikuti instruksi DNS yang muncul
   (biasanya cukup tambah 1 record A/CNAME di pengaturan domain kamu).
4. Setiap kamu push perubahan baru ke GitHub (misalnya nambah momen baru), Vercel
   otomatis build & deploy ulang — domainnya tetap sama.

## Catatan

- Semua teks di website ini masih draft, silakan dirapikan sesuai gaya bahasamu.
- Warna, font, dan elemen kucing bisa diubah di `tailwind.config.ts`.
