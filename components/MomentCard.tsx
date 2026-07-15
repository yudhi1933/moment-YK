"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Lock, ArrowUpRight } from "lucide-react";
import type { Moment } from "@/lib/moments";

function formatDate(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function MomentCard({ moment, index }: { moment: Moment; index: number }) {
  const isLocked = moment.status === "locked";

  const inner = (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={isLocked ? {} : { y: -6 }}
      className={`group relative overflow-hidden rounded-[28px] border px-7 py-8 shadow-card transition-shadow sm:px-9 sm:py-10 ${
        isLocked
          ? "border-mauve/20 bg-blush/40"
          : "cursor-pointer border-rose-dark/10 bg-white hover:shadow-card-hover"
      }`}
    >
      {/* corner paw stamp */}
      <div
        aria-hidden
        className={`absolute -right-4 -top-4 flex h-20 w-20 rotate-12 items-center justify-center rounded-full text-3xl ${
          isLocked ? "bg-mauve/10" : "bg-blush"
        }`}
      >
        {moment.emoji}
      </div>

      <p className="font-body text-xs uppercase tracking-[0.2em] text-mauve">
        {formatDate(moment.date)}
      </p>

      <h3 className="mt-3 font-display text-2xl font-medium text-plum sm:text-3xl">
        {moment.title}
      </h3>

      <p className="mt-2 max-w-xs font-body text-sm text-mauve">
        {moment.subtitle}
      </p>

      <div className="mt-6 flex items-center gap-2 font-body text-sm font-semibold">
        {isLocked ? (
          <span className="flex items-center gap-2 text-mauve/70">
            <Lock size={16} strokeWidth={2.4} />
            Segera hadir
          </span>
        ) : (
          <span className="flex items-center gap-1.5 text-rose-dark">
            Buka kenangan
            <ArrowUpRight
              size={16}
              strokeWidth={2.4}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        )}
      </div>
    </motion.div>
  );

  if (isLocked) {
    return <div aria-disabled="true">{inner}</div>;
  }

  return (
    <Link href={moment.href} className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-dark focus-visible:ring-offset-4 focus-visible:ring-offset-cream rounded-[28px]">
      {inner}
    </Link>
  );
}
