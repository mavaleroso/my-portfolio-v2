"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Download, Mail } from "lucide-react";
import { profile, socials } from "@/lib/data";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="border-t border-slate-200/90 bg-[#F8F7F4] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          data-reveal
          className="relative overflow-hidden rounded-[30px] border border-white/10 bg-[#080D1A] px-6 py-16 text-center text-white shadow-[0_36px_90px_-30px_rgba(8,13,26,0.65)] sm:px-14 sm:py-22"
        >
          {/* Architectural line grid & dual sapphire/amber ambient lights */}
          <div
            aria-hidden="true"
            className="bg-obsidian-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_72%_70%_at_50%_20%,black_25%,transparent_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-36 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-indigo-600/30 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-amber-500/15 blur-3xl"
          />

          <div className="relative">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-md">
              <span className="font-mono text-[11px] font-semibold text-amber-300">05</span>
              <span className="h-3 w-px bg-white/20" aria-hidden="true" />
              <span className="size-1.5 rounded-full bg-emerald-400" />
              <span>Open to full-time &amp; freelance work</span>
            </div>

            <h2 className="mx-auto mt-6 max-w-2xl text-3xl leading-[1.08] font-semibold tracking-tight text-white sm:text-5xl">
              Let&apos;s work{" "}
              <span className="font-serif text-[1.14em] font-normal tracking-normal text-blue-300 italic">
                together.
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-300/85 sm:text-lg">
              Have a project, role or idea in mind? Whether you need a dependable backend system,
              a full-stack web or mobile product, or an AI-native engineer on your team — let&apos;s
              talk.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={`mailto:${profile.email}?subject=${encodeURIComponent("Let's work together")}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#080D1A] shadow-[0_10px_28px_-8px_rgba(255,255,255,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-100 sm:w-auto"
              >
                <Mail className="size-4" /> Send an email
              </a>
              <button
                type="button"
                onClick={copy}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.07] px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300/60 hover:bg-white/[0.12] sm:w-auto"
              >
                {copied ? (
                  <Check className="size-4 text-emerald-400" />
                ) : (
                  <Copy className="size-4 text-slate-300" />
                )}
                <span className="font-mono text-xs sm:text-sm">
                  {copied ? "Email copied!" : profile.email}
                </span>
              </button>
              <a
                href={profile.cv}
                download
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-medium text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/35 hover:text-white sm:w-auto"
              >
                <Download className="size-4" /> Résumé
              </a>
            </div>

            <ul className="mx-auto mt-12 grid max-w-2xl grid-cols-2 gap-3 border-t border-white/10 pt-8 sm:grid-cols-4">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex flex-col items-start rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-3 text-left transition-all duration-200 hover:border-indigo-400/45 hover:bg-white/[0.09]"
                  >
                    <span className="flex w-full items-center justify-between text-xs font-semibold text-white">
                      {s.label}
                      <ArrowUpRight className="size-3.5 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-300" />
                    </span>
                    <span className="mt-1 w-full truncate font-mono text-[11px] text-slate-400">
                      {s.handle}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
