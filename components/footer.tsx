import { cacheLife } from "next/cache";
import { ArrowUp } from "lucide-react";
import { navLinks, profile } from "@/lib/data";

async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="border-t border-slate-200/90 bg-[#F8F7F4]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 text-sm text-slate-600 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="grid size-8.5 shrink-0 place-items-center rounded-xl bg-[#0B1120] font-mono text-xs font-semibold tracking-wider text-white shadow-xs">
            {profile.initials}
          </span>
          <div>
            <p className="font-semibold text-[#0B1120]">
              © <CurrentYear /> {profile.name}
            </p>
            <p className="font-mono text-xs text-slate-500">
              {profile.location} · {profile.timezone}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-6">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className="transition-colors hover:text-[#254EDB]">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0B1120] shadow-xs transition-all hover:-translate-y-0.5 hover:border-indigo-300 hover:text-[#254EDB]"
          >
            Top <ArrowUp className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
