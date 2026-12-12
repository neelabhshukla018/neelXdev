import Link from "next/link";
import { CodeXml } from "lucide-react";

export default function Logo() {
  return (
    <Link
      href="/"
      className="group flex items-center gap-3 sm:gap-4"
    >
      {/* Logo Mark */}
      <div className="relative">
        <div
          className="
            relative
            flex
            h-12
            w-12
            sm:h-14
            sm:w-14
            items-center
            justify-center
            overflow-hidden
            rounded-2xl
            border
            border-[#E5E0D8]
            bg-[#FFFFFF]
            shadow-[0_2px_10px_rgba(38,38,36,0.04)]
            transition-all
            duration-300
            group-hover:scale-[1.03]
            group-hover:-rotate-2
            group-hover:border-[#D97757]/55
            group-hover:bg-[#F0EAE0]
            dark:border-[#FAF9F6]/12
            dark:bg-[#33312E]
            dark:shadow-none
            dark:group-hover:border-[#D97757]/60
            dark:group-hover:bg-[#3D3A36]
          "
        >
          <CodeXml
            size={22}
            strokeWidth={2.25}
            className="relative z-10 text-[#262624] transition-colors duration-300 group-hover:text-[#D97757] sm:h-[26px] sm:w-[26px] dark:text-[#FAF9F6] dark:group-hover:text-[#D97757]"
          />
        </div>
      </div>

      {/* Text */}
      <div className="block">
        <h1
          className="
            font-serif
            text-xl
            sm:text-2xl
            font-semibold
            tracking-tight
            leading-none
          "
        >
          <span className="text-[#262624] dark:text-[#FAF9F6]">
            neel
          </span>

          <span className="text-[#D97757]">
            𝕏
          </span>

          <span className="text-[#262624] dark:text-[#FAF9F6]">
            dev
          </span>
        </h1>
      </div>
    </Link>
  );
}
