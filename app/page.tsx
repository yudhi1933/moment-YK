import PawPrints from "@/components/PawPrints";
import CatMascot from "@/components/CatMascot";
import MomentCard from "@/components/MomentCard";
import { moments, girlfriendName, nickname } from "@/lib/moments";

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-cream">
      <div className="absolute inset-0 bg-hero-glow" aria-hidden />
      <PawPrints />

      <section className="relative mx-auto flex max-w-3xl flex-col items-center px-6 pb-20 pt-20 text-center sm:pt-28">
        <span className="rounded-full bg-blush px-4 py-1.5 font-body text-xs font-semibold uppercase tracking-[0.25em] text-rose-dark">
          Kotak kenangan {nickname.toLowerCase()}
        </span>

        <h1 className="mt-6 font-display text-4xl italic leading-[1.15] text-plum sm:text-6xl">
          Untuk {girlfriendName},
          <br />
          <span className="not-italic">setiap momen kita disimpan di sini.</span>
        </h1>

        <p className="mt-6 max-w-lg font-body text-base text-mauve sm:text-lg">
          Satu tempat kecil yang akan terus tumbuh — setiap kali ada momen
          baru yang layak dirayakan, akan ditambahkan satu kartu lagi di sini.
        </p>

        <div className="mt-10 flex justify-center">
          <CatMascot className="h-32 w-auto sm:h-40" />
        </div>
      </section>

      <section className="relative mx-auto max-w-4xl px-6 pb-28">
        <div className="grid gap-6 sm:grid-cols-2">
          {moments.map((m, i) => (
            <MomentCard key={m.slug} moment={m} index={i} />
          ))}
        </div>
      </section>

      <footer className="relative pb-10 text-center font-hand text-lg text-mauve">
        dibuat pelan-pelan, dengan sayang 🐾
      </footer>
    </main>
  );
}
