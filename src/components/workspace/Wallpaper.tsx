"use client";

import { useEffect, useState } from "react";

type Star = {
  left: number;
  top: number;
  opacity: number;
  size: number;
};

export default function Wallpaper() {
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    const generated = Array.from({ length: 70 }, () => ({
      left: Math.random() * 100,
      top: Math.random() * 55,
      opacity: 0.2 + Math.random() * 0.65,
      size: Math.random() > 0.8 ? 3 : 2,
    }));

    setStars(generated);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden bg-gradient-to-br from-[#FAF9F6] via-[#F0EAE0] to-[#E5E0D8] transition-colors duration-500 dark:from-[#2C2A27] dark:via-[#262624] dark:to-[#1D1C1A]">
      {/* Warm Editorial Accents */}
      <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[#FFFFFF]/65 blur-3xl dark:bg-[#3A3733]/35" />
      <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#D97757]/12 blur-3xl dark:bg-[#D97757]/10" />

      {/* Stars (Dark Mode) */}
      <div className="hidden dark:block absolute inset-0">
        {stars.map((star, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-[#FAF9F6]"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: star.size,
              height: star.size,
              opacity: star.opacity,
            }}
          />
        ))}
      </div>

      {/* Subtle Paper Grain */}
      <div
        className="absolute inset-0 opacity-[0.04] mix-blend-soft-light"
        style={{
          backgroundImage:
            "radial-gradient(circle,#262624 1px,transparent 1px)",
          backgroundSize: "4px 4px",
        }}
      />
    </div>
  );
}
