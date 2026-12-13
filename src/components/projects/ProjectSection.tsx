"use client";

import { motion } from "framer-motion";

import { ProjectProvider } from "./context/ProjectContext";
import { ProjectWindow } from "./window/ProjectWindow";

export function ProjectSection() {
  return (
    <ProjectProvider>
      <section
        id="projects"
        className="
          relative
          w-full
          overflow-hidden
          py-10
          sm:py-12
          lg:py-14
        "
      >
        {/* Subtle Warm Background Depth */}
        <div
          className="
            pointer-events-none
            absolute
            left-1/2
            top-1/2
            h-[700px]
            w-[700px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-[#F0EAE0]/70
            blur-[160px]
            dark:bg-[#33312E]/45
          "
        />

        <div
          className="
            relative
            mx-auto
            w-full
            max-w-7xl
            px-5
            sm:px-6
            lg:px-8
          "
        >
          {/* Section Header */}
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.3,
            }}
            transition={{
              duration: 0.6,
            }}
            className="mb-8 text-center sm:mb-10"
          >
            <span
              className="
                inline-flex
                rounded-full
                border
                border-[#E5E0D8]
                bg-[#F0EAE0]
                px-4
                py-1.5
                text-xs
                font-semibold
                uppercase
                tracking-[0.25em]
                text-[#D97757]
                dark:border-[#FAF9F6]/12
                dark:bg-[#33312E]
                dark:text-[#D97757]
              "
            >
              Portfolio
            </span>

            <h2
              className="
                mt-4
                font-serif
                text-4xl
                font-semibold
                tracking-tight
                text-[#262624]
                dark:text-[#FAF9F6]
                sm:text-5xl
                lg:text-6xl
              "
            >
              Featured Projects
            </h2>

            <p
              className="
                mx-auto
                mt-3
                max-w-3xl
                text-base
                leading-7
                text-[#68635C]
                dark:text-[#A39D94]
                sm:text-lg
              "
            >
              A collection of full-stack applications, developer tools,
              and real-world products focused on creating modern,
              scalable, and engaging digital experiences.
            </p>
          </motion.div>

          {/* Project Showcase Window */}
          <ProjectWindow />
        </div>
      </section>
    </ProjectProvider>
  );
}

export default ProjectSection;
