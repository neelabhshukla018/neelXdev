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
          border-slate-200/80
          bg-white/75
          shadow-sm
          backdrop-blur-xl
          dark:border-white/10
          dark:bg-white/5
          dark:shadow-none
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
        border-slate-200/80
        bg-white/75
        shadow-sm
        backdrop-blur-xl
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-amber-500/40
        hover:bg-amber-50
        hover:shadow-lg
        hover:shadow-amber-500/15
        dark:border-white/10
        dark:bg-white/5
        dark:shadow-none
        dark:hover:border-blue-500/50
        dark:hover:bg-blue-500/10
        dark:hover:shadow-blue-500/20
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
              className="text-yellow-300"
            />
          ) : (
            <Sun
              size={18}
              className="text-amber-500"
            />
          )}
        </motion.div>
      </AnimatePresence>
    </button>
  );
}
