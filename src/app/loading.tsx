export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FAF9F6] text-[#262624] dark:bg-[#262624] dark:text-[#FAF9F6]">
      <div className="flex items-center gap-3 rounded-full border border-[#E5E0D8] bg-[#FFFFFF] px-5 py-2.5 shadow-xs dark:border-[#FAF9F6]/12 dark:bg-[#33312E]">
        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#D97757]" />
        <p className="font-serif text-base italic tracking-wide text-[#262624] dark:text-[#FAF9F6]">
          Loading...
        </p>
      </div>
    </main>
  );
}
