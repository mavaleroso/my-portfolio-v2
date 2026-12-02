/** Section heading: architectural index, eyebrow, title and optional intro. Supports light and dark bands. */
export function SectionHeader({
  index,
  eyebrow,
  title,
  intro,
  tone = "light",
  children,
}: {
  index?: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  tone?: "light" | "dark";
  children?: React.ReactNode;
}) {
  const isDark = tone === "dark";

  return (
    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div data-reveal className="max-w-2xl">
        <div
          className={`inline-flex items-center gap-2.5 rounded-full border px-3 py-1 ${
            isDark
              ? "border-indigo-400/25 bg-indigo-500/10"
              : "border-indigo-200/80 bg-indigo-50/70"
          }`}
        >
          {index && (
            <span
              className={`font-mono text-[11px] font-semibold tracking-wider ${
                isDark ? "text-indigo-300" : "text-[#254EDB]"
              }`}
            >
              {index}
            </span>
          )}
          {index && (
            <span
              className={`h-3 w-px ${isDark ? "bg-indigo-300/30" : "bg-indigo-300/80"}`}
              aria-hidden="true"
            />
          )}
          <p
            className={`text-[11px] font-semibold tracking-[0.14em] uppercase ${
              isDark ? "text-indigo-200" : "text-[#254EDB]"
            }`}
          >
            {eyebrow}
          </p>
        </div>

        <h2
          className={`mt-4 text-3xl leading-[1.1] font-semibold tracking-[-0.025em] sm:text-4xl lg:text-[2.7rem] ${
            isDark ? "text-white" : "text-[#0B1120]"
          }`}
        >
          {title}
        </h2>
        {intro && (
          <p
            className={`mt-4 max-w-xl text-base leading-relaxed sm:text-lg ${
              isDark ? "text-slate-400" : "text-slate-600"
            }`}
          >
            {intro}
          </p>
        )}
      </div>
      {children}
    </div>
  );
}

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-all duration-200 active:scale-[0.98] cursor-pointer";

export const button = {
  primary: `${buttonBase} bg-[#0B1120] text-white shadow-[0_1px_2px_rgba(11,17,32,0.22),0_10px_24px_-10px_rgba(37,78,219,0.5)] hover:bg-[#17213A] hover:-translate-y-0.5`,
  accent: `${buttonBase} bg-[#254EDB] text-white shadow-[0_1px_2px_rgba(37,78,219,0.25),0_12px_28px_-10px_rgba(37,78,219,0.55)] hover:bg-[#1E40AF] hover:-translate-y-0.5`,
  secondary: `${buttonBase} border border-slate-300/90 bg-white text-[#0B1120] shadow-[0_1px_2px_rgba(11,17,32,0.04)] hover:border-indigo-300 hover:bg-indigo-50/40 hover:-translate-y-0.5`,
  subtle: `${buttonBase} border border-slate-200 bg-slate-100/80 text-[#0B1120] hover:border-slate-300 hover:bg-slate-100`,
};
