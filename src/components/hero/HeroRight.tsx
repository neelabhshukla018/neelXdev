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
      {/* Subtle Warm Ambient Depth */}

      <div className="absolute right-0 top-10 h-96 w-96 rounded-full bg-[#F0EAE0]/70 blur-[160px] dark:bg-[#33312E]/45" />

      <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-[#D97757]/[0.06] blur-[160px] dark:bg-[#D97757]/[0.06]" />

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
