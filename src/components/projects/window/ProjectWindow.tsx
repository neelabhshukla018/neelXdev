"use client";

import { motion } from "framer-motion";

import { WindowHeader } from "./WindowHeader";
import { WindowBody } from "./WindowBody";

export function ProjectWindow() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration: 0.7,
        ease: "easeOut",
      }}
      className="
        relative
        w-full
        overflow-hidden
        rounded-3xl
        border
        border-slate-200/90
        bg-white/85
        shadow-[0_25px_70px_rgba(15,23,42,0.1)]
        backdrop-blur-xl
        dark:border-white/10
        dark:bg-zinc-900/90
        dark:shadow-[0_30px_80px_rgba(0,0,0,0.45)]
      "
    >
      <WindowHeader />

      <WindowBody />
    </motion.div>
  );
}

export default ProjectWindow;