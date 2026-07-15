"use client";

import { useEffect, useState } from "react";

function getTimeLeft(targetDate: string) {
  const target = new Date(targetDate + "T00:00:00+07:00").getTime();
  const now = Date.now();
  const diff = Math.max(target - now, 0);

  return {
    total: diff,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const UNITS: { key: "days" | "hours" | "minutes" | "seconds"; label: string }[] = [
  { key: "days", label: "Hari" },
  { key: "hours", label: "Jam" },
  { key: "minutes", label: "Menit" },
  { key: "seconds", label: "Detik" },
];

export default function Countdown({ targetDate }: { targetDate: string }) {
  const [time, setTime] = useState<ReturnType<typeof getTimeLeft> | null>(null);

  useEffect(() => {
    setTime(getTimeLeft(targetDate));
    const id = setInterval(() => setTime(getTimeLeft(targetDate)), 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  if (!time) {
    // stable placeholder for SSR to avoid layout shift / hydration mismatch
    return (
      <div className="grid grid-cols-4 gap-3 sm:gap-4" aria-hidden>
        {UNITS.map((u) => (
          <div key={u.key} className="rounded-2xl bg-white/70 py-4 text-center shadow-card">
            <div className="font-display text-2xl text-plum sm:text-4xl">--</div>
            <div className="mt-1 font-body text-[11px] uppercase tracking-wider text-mauve">
              {u.label}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (time.total === 0) {
    return (
      <p className="font-display text-2xl italic text-rose-dark sm:text-3xl">
        Hari ini harinya! Selamat ulang tahun 🎉
      </p>
    );
  }

  return (
    <div
      className="grid grid-cols-4 gap-3 sm:gap-4"
      role="timer"
      aria-label="Hitung mundur ulang tahun"
    >
      {UNITS.map((u) => (
        <div
          key={u.key}
          className="rounded-2xl bg-white py-4 text-center shadow-card ring-1 ring-rose-dark/5"
        >
          <div className="font-display text-2xl tabular-nums text-plum sm:text-4xl">
            {String(time[u.key]).padStart(2, "0")}
          </div>
          <div className="mt-1 font-body text-[11px] uppercase tracking-wider text-mauve">
            {u.label}
          </div>
        </div>
      ))}
    </div>
  );
}
