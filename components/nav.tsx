"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { navLinks, profile } from "@/lib/data";
import { button } from "./ui";

export function Nav() {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-42% 0px -52% 0px" },
    );
    for (const { id } of navLinks) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-slate-200/90 bg-[#F8F7F4]/90 shadow-[0_6px_28px_-18px_rgba(11,17,32,0.18)] backdrop-blur-xl"
          : "border-b border-transparent bg-[#F8F7F4]/55 backdrop-blur-md"
      }`}
    >
      {/* Sapphire-to-amber scroll progress hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left bg-gradient-to-r from-[#254EDB] via-indigo-500 to-amber-500 transition-opacity duration-300"
        style={{
          transform: `scaleX(${progress})`,
          opacity: scrolled ? 1 : 0,
        }}
      />

      <nav className="mx-auto flex h-17 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="group inline-flex items-center gap-2.5">
          <span className="grid size-8.5 place-items-center rounded-xl bg-[#0B1120] font-mono text-xs font-semibold tracking-wider text-white shadow-[0_2px_8px_-2px_rgba(11,17,32,0.45)] ring-1 ring-white/15 transition-transform duration-200 group-hover:scale-105">
            {profile.initials}
          </span>
          <span className="flex flex-col">
            <span className="text-sm leading-none font-semibold tracking-tight text-[#0B1120]">
              {profile.name}
            </span>
            <span className="mt-1 hidden text-[11px] leading-none text-slate-500 sm:block">
              {profile.role}
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 rounded-full border border-slate-200/90 bg-white/75 p-1 shadow-[0_1px_2px_rgba(11,17,32,0.03)] backdrop-blur-md md:flex">
          {navLinks.map((link) => {
            const isActive = active === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-[#0B1120] text-white shadow-[0_2px_8px_-2px_rgba(11,17,32,0.3)]"
                      : "text-slate-600 hover:bg-slate-100/80 hover:text-[#0B1120]"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-2 md:flex">
          <a href={profile.cv} download className={`${button.secondary} px-4 py-2 text-xs`}>
            <Download className="size-3.5" />
            Résumé
          </a>
          <a href="#contact" className={`${button.accent} px-4 py-2 text-xs`}>
            Get in touch
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="grid size-10 place-items-center rounded-xl border border-slate-200 bg-white text-[#0B1120] shadow-xs transition-colors hover:bg-slate-50 md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-slate-200 bg-[#F8F7F4]/98 px-5 pb-6 backdrop-blur-xl md:hidden">
          <ul className="divide-y divide-slate-200/80 py-2">
            {navLinks.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between py-3.5 text-base font-medium transition-colors ${
                      isActive ? "text-[#254EDB]" : "text-[#0B1120] hover:text-[#254EDB]"
                    }`}
                  >
                    {link.label}
                    {isActive && <span className="size-1.5 rounded-full bg-[#254EDB]" />}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <a href={profile.cv} download className={button.secondary}>
              <Download className="size-4" />
              Résumé
            </a>
            <a href="#contact" onClick={() => setOpen(false)} className={button.accent}>
              Get in touch
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
