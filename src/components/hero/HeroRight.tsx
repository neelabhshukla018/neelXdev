import DeveloperScene from "@/components/workspace/DeveloperScene";

export default function HeroRight() {
  return (
    <div
      className="
        relative
        flex
        h-full
        w-full
        items-center
        justify-center
      "
    >
      {/* Ambient Glow */}

      <div className="absolute right-0 top-10 h-96 w-96 rounded-full bg-sky-400/20 blur-[160px] dark:bg-cyan-500/10" />

      <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-violet-400/15 blur-[160px] dark:bg-violet-500/10" />

      {/* Desktop Only */}

      <div
        className="
          hidden
          lg:flex

          h-full
          w-full

          items-center
          justify-center

          origin-center

          scale-[0.82]
          xl:scale-[0.88]
          2xl:scale-100
        "
      >
        <DeveloperScene />
      </div>
    </div>
  );
}
