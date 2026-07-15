"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Gift } from "lucide-react";

export default function GiftReveal({ message }: { message: string }) {
  const [opened, setOpened] = useState(false);

  const handleOpen = useCallback(() => {
    setOpened(true);
    const colors = ["#FF6FA5", "#E8B23D", "#FFC6DC", "#4A1942"];
    confetti({
      particleCount: 90,
      spread: 75,
      startVelocity: 32,
      origin: { y: 0.6 },
      colors,
    });
    setTimeout(() => {
      confetti({
        particleCount: 50,
        spread: 100,
        origin: { y: 0.5 },
        colors,
      });
    }, 250);
  }, []);

  return (
    <div className="flex flex-col items-center text-center">
      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.button
            key="button"
            type="button"
            onClick={handleOpen}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-3 rounded-full bg-rose-dark px-8 py-4 font-body text-base font-semibold text-cream shadow-card-hover transition-colors hover:bg-plum focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-dark focus-visible:ring-offset-4 focus-visible:ring-offset-cream"
          >
            <Gift size={20} strokeWidth={2.2} />
            Buka pesan untukmu
          </motion.button>
        ) : (
          <motion.div
            key="message"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="relative max-w-xl rounded-[28px] bg-white px-8 py-10 shadow-card ring-1 ring-rose-dark/10 sm:px-12 sm:py-12"
          >
            <span
              aria-hidden
              className="absolute -top-5 left-1/2 -translate-x-1/2 rounded-full bg-gold px-4 py-1 text-lg shadow-card"
            >
              🐾
            </span>
            <p className="whitespace-pre-line font-hand text-2xl leading-relaxed text-plum sm:text-3xl">
              {message}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
