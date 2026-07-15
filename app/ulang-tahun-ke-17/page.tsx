import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import PawPrints from "@/components/PawPrints";
import Countdown from "@/components/Countdown";
import GiftReveal from "@/components/GiftReveal";
import PhotoGallery, { type GalleryPhoto } from "@/components/PhotoGallery";
import { girlfriendName, moments } from "@/lib/moments";

const thisMoment = moments.find((m) => m.slug === "ulang-tahun-ke-17")!;

// Draft ucapan — silakan diedit/dirapikan sesuai gaya bahasa kamu sendiri.
const message = `Selamat ulang tahun ke-17, ${girlfriendName}.

Semoga tahun ini jadi tahun yang penuh hal baik buatmu — semangat yang selalu terjaga,
langkah yang makin mantap, dan mimpi-mimpi yang perlahan mulai kelihatan jalannya.

Terima kasih sudah jadi teman cerita, tempat berbagi hal receh sampai hal serius,
dan selalu bisa diandalkan. Semoga hari ini dipenuhi tawa, kejutan kecil,
dan orang-orang yang bikin kamu senyum terus.

Selamat bertambah usia. Aku ikut senang merayakannya. 🐾`;

// Ganti caption/foto di bawah dengan foto asli Kerianti.
// Cukup timpa file di /public/photos/photo-1.jpg ... photo-8.jpg
const photos: GalleryPhoto[] = [
  { src: "/photos/photo-1.jpg", alt: "Foto kenangan 1", caption: "" },
  { src: "/photos/photo-2.jpg", alt: "Foto kenangan 2", caption: "" },
  { src: "/photos/photo-3.jpg", alt: "Foto kenangan 3", caption: "" },
  { src: "/photos/photo-4.jpg", alt: "Foto kenangan 4", caption: "" },
  { src: "/photos/photo-5.jpg", alt: "Foto kenangan 5", caption: "" },
  { src: "/photos/photo-6.jpg", alt: "Foto kenangan 6", caption: "" },
  { src: "/photos/photo-7.jpg", alt: "Foto kenangan 7", caption: "" },
  { src: "/photos/photo-8.jpg", alt: "Foto kenangan 8", caption: "" },
];

export default function UlangTahunPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-cream">
      <div className="absolute inset-0 bg-hero-glow" aria-hidden />
      <PawPrints />

      <div className="relative mx-auto max-w-5xl px-6 pt-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-body text-sm font-medium text-mauve transition-colors hover:bg-blush hover:text-rose-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-dark"
        >
          <ArrowLeft size={16} />
          Kembali ke kotak kenangan
        </Link>
      </div>

      {/* Hero */}
      <section className="relative mx-auto flex max-w-3xl flex-col items-center px-6 pb-16 pt-10 text-center sm:pt-14">
        <span className="text-4xl">🎂</span>
        <h1 className="mt-5 font-display text-4xl italic leading-tight text-plum sm:text-6xl">
          Ulang Tahun ke-17
        </h1>
        <p className="mt-4 font-body text-base text-mauve sm:text-lg">
          {new Date(thisMoment.date + "T00:00:00").toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
          , untuk {girlfriendName}.
        </p>

        <div className="mt-10 w-full max-w-md">
          <Countdown targetDate={thisMoment.date} />
        </div>
      </section>

      {/* Message reveal */}
      <section className="relative mx-auto max-w-3xl px-6 pb-20">
        <GiftReveal message={message} />
      </section>

      {/* Photo gallery */}
      <section className="relative mx-auto max-w-6xl px-6 pb-24">
        <div className="mb-10 text-center">
          <h2 className="font-display text-3xl italic text-plum sm:text-4xl">
            Sekeping kenangan
          </h2>
          <p className="mt-2 font-body text-sm text-mauve">
            Ganti file di{" "}
            <code className="rounded bg-blush px-1.5 py-0.5 text-xs">
              /public/photos/
            </code>{" "}
            dengan foto asli — tata letaknya menyesuaikan otomatis.
          </p>
        </div>
        <PhotoGallery photos={photos} />
      </section>

      <footer className="relative pb-14 text-center font-hand text-lg text-mauve">
        selamat bertambah usia, {girlfriendName} 🐾
      </footer>
    </main>
  );
}
