"use client";

import FadeIn from "./animations/FadeIn";
import SlideAnimation from "./animations/SlideAnimation";

import { useTerminal } from "./hooks/useTerminal";

import CommandSidebar from "./sidebar/CommandSidebar";
import Terminal from "./terminal/Terminal";

const AboutSection = () => {
  const { activeCommand, currentData, selectCommand } = useTerminal();

  return (
    <section
      id="about"
      className="relative w-full overflow-hidden pt-6 pb-10 lg:pt-8 lg:pb-14"
    >
      <div className="relative z-10 mx-auto max-w-[1700px] px-5 lg:px-10 xl:px-16">
        {/* Heading */}
        <FadeIn>
          <div className="mb-8 text-center sm:mb-10">
            <p className="font-mono text-xs uppercase tracking-[0.35em] text-[#D97757]">
              DEVELOPER WORKSPACE
            </p>

            <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-[#262624] dark:text-[#FAF9F6] md:text-5xl">
              About Me
            </h2>

            <p className="mx-auto mt-3 max-w-3xl text-lg leading-7 text-[#68635C] dark:text-[#A39D94]">
              Navigate through my developer profile using terminal commands.
            </p>
          </div>
        </FadeIn>

        {/* Main Window */}
        <SlideAnimation>
          <div
            className="
              overflow-hidden
              rounded-[28px]
              border
              border-[#E5E0D8]
              bg-[#FFFFFF]
              shadow-[0_22px_60px_rgba(38,38,36,0.06)]
              dark:border-[#FAF9F6]/12
              dark:bg-[#2E2C29]
              dark:shadow-[0_30px_90px_rgba(0,0,0,0.45)]
            "
          >
            <div className="flex flex-col lg:flex-row">
              <CommandSidebar
                activeCommand={activeCommand}
                onSelect={selectCommand}
              />

              <div className="flex-1 p-4 lg:p-6">
                <Terminal data={currentData} />
              </div>
            </div>
          </div>
        </SlideAnimation>
      </div>
    </section>
  );
};

export default AboutSection;
