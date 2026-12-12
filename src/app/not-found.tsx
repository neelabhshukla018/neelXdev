import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FAF9F6] text-[#262624] px-6 dark:bg-[#262624] dark:text-[#FAF9F6]">
      <div className="w-full max-w-3xl rounded-2xl border border-[#E5E0D8] bg-[#FFFFFF] shadow-[0_20px_50px_rgba(38,38,36,0.08)] overflow-hidden dark:border-[#FAF9F6]/12 dark:bg-[#33312E] dark:shadow-[0_25px_70px_rgba(0,0,0,0.45)]">
        {/* Editor Header */}
        <div className="flex items-center gap-2 border-b border-[#E5E0D8] bg-[#F0EAE0] px-4 py-3 dark:border-[#FAF9F6]/10 dark:bg-[#2A2825]">
          <span className="h-3 w-3 rounded-full bg-[#D97757]" />
          <span className="h-3 w-3 rounded-full bg-[#827D75]/60" />
          <span className="h-3 w-3 rounded-full bg-[#262624]/30 dark:bg-[#FAF9F6]/30" />
          <span className="ml-4 font-mono text-sm text-[#827D75] dark:text-[#A39D94]">
            error.tsx
          </span>
        </div>

        {/* Code */}
        <div className="p-8 font-mono text-sm md:text-base">
          <p className="text-[#D97757]">
            <span className="text-[#827D75] dark:text-[#A39D94]">1</span> throw new Error(
            &quot;404&quot;);
          </p>

          <p className="mt-4">
            <span className="text-[#827D75] dark:text-[#A39D94]">2</span>{" "}
            <span className="font-semibold text-[#D97757]">const</span>{" "}
            <span className="text-[#262624] dark:text-[#FAF9F6]">message</span> ={" "}
            <span className="text-[#8B5A42] dark:text-[#DEC3B0]">
              &quot;Oops! Page not found.&quot;
            </span>
            ;
          </p>

          <p className="mt-4">
            <span className="text-[#827D75] dark:text-[#A39D94]">3</span>{" "}
            <span className="font-semibold text-[#D97757]">return</span>{" "}
            <span className="text-[#68635C] dark:text-[#A39D94]">&lt;HomePage /&gt;</span>;
          </p>

          <div className="mt-10">
            <Link
              href="/"
              className="inline-flex rounded-xl border border-[#E5E0D8] bg-[#262624] px-5 py-2.5 text-sm font-medium text-[#FAF9F6] transition hover:bg-[#D97757] dark:border-[#FAF9F6]/15 dark:bg-[#FAF9F6] dark:text-[#262624] dark:hover:bg-[#D97757] dark:hover:text-[#FFFFFF]"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
