"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";

const emptySubscribe = () => () => {};

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!mounted) {
    return (
      <div
        className="
          h-11
          w-11
          rounded-2xl
          border
          border-[#E5E0D8]
          bg-[#FFFFFF]
          dark:border-[#FAF9F6]/12
          dark:bg-[#33312E]
        "
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to Light Theme" : "Switch to Dark Theme"}
      title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      className="
        group
        relative
        flex
        h-11
        w-11
        items-center
        justify-center
        overflow-hidden
        rounded-2xl
        border
        border-[#E5E0D8]
        bg-[#FFFFFF]
        transition-all
        duration-300
        hover:-translate-y-0.5
        hover:border-[#D97757]/55
        hover:bg-[#F0EAE0]
        dark:border-[#FAF9F6]/12
        dark:bg-[#33312E]
        dark:hover:border-[#D97757]/60
        dark:hover:bg-[#3D3A36]
      "
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={isDark ? "moon" : "sun"}
          initial={{
            opacity: 0,
            rotate: -90,
            scale: 0.5,
          }}
          animate={{
            opacity: 1,
            rotate: 0,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            rotate: 90,
            scale: 0.5,
          }}
          transition={{
            duration: 0.25,
          }}
        >
          {isDark ? (
            <Moon
              size={18}
              className="text-[#FAF9F6] transition-colors group-hover:text-[#D97757]"
            />
          ) : (
            <Sun
              size={18}
              className="text-[#262624] transition-colors group-hover:text-[#D97757]"
            />
          )}
        </motion.div>
      </AnimatePresence>
    </button>
  );
}
