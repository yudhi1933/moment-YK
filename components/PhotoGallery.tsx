"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption?: string;
}

const ROTATIONS = [-4, 3, -2, 5, -5, 2, -3, 4];

export default function PhotoGallery({ photos }: { photos: GalleryPhoto[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4">
      {photos.map((photo, i) => {
        const rotation = ROTATIONS[i % ROTATIONS.length];
        return (
          <motion.figure
            key={photo.src}
            initial={{ opacity: 0, y: 20, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: rotation }}
            whileHover={{ rotate: 0, scale: 1.05, zIndex: 10 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="relative rounded-sm bg-white p-2.5 pb-6 shadow-card"
          >
            {/* washi tape corner */}
            <span
              aria-hidden
              className="absolute -top-3 left-1/2 h-6 w-14 -translate-x-1/2 -rotate-3 rounded-sm bg-blush-deep/70"
            />
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-blush">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 22vw"
                className="object-cover"
              />
            </div>
            {photo.caption && (
              <figcaption className="mt-2 text-center font-hand text-base text-mauve">
                {photo.caption}
              </figcaption>
            )}
          </motion.figure>
        );
      })}
    </div>
  );
}
