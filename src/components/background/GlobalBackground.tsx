"use client";

const GlobalBackground = () => {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Base Background */}
      <div className="absolute inset-0 bg-[#f8fafc] transition-colors duration-500 dark:bg-[#05070d]" />

      {/* Subtle Radial Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.06),transparent_60%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.08),transparent_60%)]" />

      {/* Grid */}
      <div
        className="
          absolute inset-0 opacity-70 transition-opacity duration-500 dark:opacity-55
          bg-[linear-gradient(rgba(15,23,42,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.045)_1px,transparent_1px)]
          dark:bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)]
          bg-[size:56px_56px]
          [mask-image:radial-gradient(circle_at_center,black,transparent_90%)]
        "
      />

      {/* Left Glow */}
      <div className="absolute -left-48 top-10 h-[650px] w-[650px] rounded-full bg-sky-400/20 blur-[180px] transition-all duration-500 dark:bg-cyan-500/10" />

      {/* Right Glow */}
      <div className="absolute -right-48 bottom-0 h-[650px] w-[650px] rounded-full bg-violet-400/18 blur-[180px] transition-all duration-500 dark:bg-violet-500/10" />

      {/* Center Glow */}
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-400/12 blur-[180px] transition-all duration-500 dark:bg-blue-500/5" />
    </div>
  );
};

export default GlobalBackground;
