"use client";

const GlobalBackground = () => {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Base Warm Cream / Deep Charcoal Background */}
      <div className="absolute inset-0 bg-[#FAF9F6] transition-colors duration-500 dark:bg-[#262624]" />

      {/* Subtle Warm Top Editorial Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(240,234,224,0.65),transparent_65%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(250,249,246,0.035),transparent_60%)]" />

      {/* Quiet Architectural Grid */}
      <div
        className="
          absolute inset-0 opacity-60 transition-opacity duration-500 dark:opacity-45
          bg-[linear-gradient(rgba(38,38,36,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,36,0.035)_1px,transparent_1px)]
          dark:bg-[linear-gradient(rgba(250,249,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(250,249,246,0.03)_1px,transparent_1px)]
          bg-[size:56px_56px]
          [mask-image:radial-gradient(circle_at_center,black,transparent_90%)]
        "
      />

      {/* Subtle Warm Ambient Surfaces */}
      <div className="absolute -left-48 top-10 h-[600px] w-[600px] rounded-full bg-[#F0EAE0]/80 blur-[180px] transition-all duration-500 dark:bg-[#33312E]/50" />

      <div className="absolute -right-48 bottom-0 h-[560px] w-[560px] rounded-full bg-[#D97757]/[0.045] blur-[180px] transition-all duration-500 dark:bg-[#D97757]/[0.05]" />
    </div>
  );
};

export default GlobalBackground;
