export default function MonitorStand() {
  return (
    <div className="relative flex flex-col items-center">
      {/* Neck */}
      <div
        className="
          h-16
          w-8
          rounded-b-[18px]
          bg-gradient-to-b
          from-[#E5E0D8]
          via-[#CFC8BC]
          to-[#ADA69A]
          shadow-inner
        "
      />

      {/* Joint */}
      <div
        className="
          -mt-1
          h-2
          w-12
          rounded-full
          bg-gradient-to-b
          from-[#E5E0D8]
          to-[#B2ABA0]
        "
      />

      {/* Base */}
      <div
        className="
          mt-3
          h-4
          w-40
          rounded-full
          bg-gradient-to-b
          from-[#F0EAE0]
          via-[#DBD4C9]
          to-[#AEA79B]
          shadow-[0_8px_22px_rgba(38,38,36,0.18)]
        "
      />

      {/* Shadow */}
      <div
        className="
          mt-1
          h-5
          w-52
          rounded-full
          bg-[#262624]/20
          blur-lg
          dark:bg-black/40
        "
      />
    </div>
  );
}
