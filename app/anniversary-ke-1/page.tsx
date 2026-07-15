import PawPrints from "../../components/PawPrints";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function AnniversaryKeSatu() {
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
      <section className="relative mx-auto flex max-w-3xl flex-col items-center px-6 pb-20 pt-20 text-center sm:pt-28">
        <span className="text-4xl">💌</span>
        <h1 className="mt-5 font-display text-4xl italic leading-tight text-plum sm:text-6xl">Anniversary ke-1</h1>
        <p className="mt-4 font-body text-base text-mauve sm:text-lg">Segera hadir — kenangan berikutnya sedang ditulis</p>
      </section>
    </main>
  );
}
