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
      opacity: 0.2 + Math.random() * 0.8,
      size: Math.random() > 0.8 ? 3 : 2,
    }));

    setStars(generated);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden bg-gradient-to-br from-sky-200 via-indigo-100 to-purple-200 transition-colors duration-500 dark:from-[#0f0b1d] dark:via-[#120e29] dark:to-[#090d1a]">
      {/* Daylight / Aurora Glows */}
      <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-sky-300/60 blur-3xl dark:bg-cyan-500/15" />
      <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-violet-300/50 blur-3xl dark:bg-violet-500/15" />

      {/* Stars (Dark Mode) */}
      <div className="hidden dark:block absolute inset-0">
        {stars.map((star, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-white"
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

      {/* Noise */}
      <div
        className="absolute inset-0 opacity-[0.04] mix-blend-soft-light"
        style={{
          backgroundImage:
            "radial-gradient(circle,#fff 1px,transparent 1px)",
          backgroundSize: "4px 4px",
        }}
      />
    </div>
  );
}