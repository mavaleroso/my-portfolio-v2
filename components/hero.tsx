"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check, Copy, Download, MapPin } from "lucide-react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { coreTechnologies, journey, profile, socials, stats } from "@/lib/data";
import { button } from "./ui";

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const current = journey[0];

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({ delay: 0.08 });
        tl.fromTo(
          "[data-hero]",
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, stagger: 0.07, duration: 0.85 },
        )
          .fromTo(
            "[data-hero-photo]",
            { autoAlpha: 0, y: 24, scale: 0.97 },
            { autoAlpha: 1, y: 0, scale: 1, duration: 1.05 },
            0.14,
          )
          .fromTo(
            "[data-hero-card]",
            { autoAlpha: 0, y: 12 },
            { autoAlpha: 1, y: 0, duration: 0.7 },
            0.55,
          )
          .fromTo(
            "[data-hero-strip]",
            { autoAlpha: 0, y: 14 },
            { autoAlpha: 1, y: 0, duration: 0.75 },
            0.65,
          );

        root.current!.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
          const end = Number(el.dataset.count);
          const suffix = el.dataset.suffix ?? "";
          const obj = { v: 0 };
          tl.to(
            obj,
            {
              v: end,
              duration: 1.5,
              ease: "power2.out",
              onUpdate: () => {
                el.textContent = `${Math.round(obj.v)}${suffix}`;
              },
            },
            0.45,
          );
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      id="top"
      ref={root}
      className="relative overflow-hidden bg-[#F8F7F4] pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* Architectural backdrop: dot grid + harmonious sapphire & warm-amber ambient light */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-dot-grid absolute inset-x-0 top-0 h-[580px] [mask-image:radial-gradient(ellipse_80%_65%_at_50%_18%,black_30%,transparent_100%)] opacity-85" />
        <div className="absolute -top-40 right-[-6%] h-[520px] w-[520px] rounded-full bg-indigo-500/[0.09] blur-3xl" />
        <div className="absolute top-28 right-[14%] h-[340px] w-[340px] rounded-full bg-amber-400/[0.11] blur-3xl" />
        <div className="absolute top-36 left-[-10%] h-[360px] w-[360px] rounded-full bg-blue-500/[0.06] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div data-anim data-hero className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/90 px-3.5 py-1 text-xs font-medium text-emerald-800 shadow-[0_1px_2px_rgba(16,185,129,0.08)]">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                </span>
                Available for new opportunities
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/90 px-3 py-1 font-mono text-[11px] text-slate-600 shadow-2xs">
                <MapPin className="size-3 text-[#254EDB]" />
                {profile.location} · {profile.timezone}
              </span>
            </div>

            <p
              data-anim
              data-hero
              className="mt-7 inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-slate-500 uppercase"
            >
              <span className="h-px w-6 bg-[#254EDB]" aria-hidden="true" />
              {profile.name} · {profile.role}
            </p>

            <h1
              data-anim
              data-hero
              className="mt-3.5 text-[2.75rem] leading-[1.04] font-semibold tracking-[-0.035em] text-[#0B1120] sm:text-5xl lg:text-[3.9rem]"
            >
              Building resilient systems
              <br />
              <span className="text-slate-700">&amp; modern </span>
              <span className="font-serif text-[1.14em] font-normal tracking-normal text-[#254EDB] italic">
                software.
              </span>
            </h1>

            <p
              data-anim
              data-hero
              className="mt-6 max-w-xl text-base leading-[1.7] text-slate-600 sm:text-[1.1rem]"
            >
              Specializing in{" "}
              <strong className="font-semibold text-[#0B1120]">
                Node.js, REST APIs, and PostgreSQL
              </strong>{" "}
              — I design reliable backend architectures and full-stack web &amp; mobile products,
              pairing disciplined engineering with AI-assisted workflows to ship cleaner software
              faster.
            </p>

            <div data-anim data-hero className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#work" className={`${button.primary} group px-6 py-3`}>
                View selected work
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
              <a href={profile.cv} download className={`${button.secondary} px-6 py-3`}>
                Download résumé
                <Download className="size-4" />
              </a>
            </div>

            <div
              data-anim
              data-hero
              className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500"
            >
              <span className="font-mono tracking-wider text-slate-400 uppercase">Connect</span>
              <span className="h-3 w-px bg-slate-300" aria-hidden="true" />
              {socials.slice(0, 2).map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-slate-700 transition-colors hover:text-[#254EDB]"
                >
                  {s.label}
                  <ArrowUpRight className="size-3 text-slate-400" />
                </a>
              ))}
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white/85 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:text-[#254EDB]"
              >
                {copied ? (
                  <Check className="size-3 text-emerald-600" />
                ) : (
                  <Copy className="size-3 text-slate-400" />
                )}
                {copied ? "Copied email!" : profile.email}
              </button>
            </div>

            <dl
              data-anim
              data-hero
              className="mt-10 grid max-w-lg grid-cols-3 divide-x divide-slate-200/90 border-t border-slate-200/90 pt-7"
            >
              {stats.map((s) => (
                <div key={s.label} className="px-4 first:pl-0">
                  <dd
                    data-count={s.value}
                    data-suffix={s.suffix}
                    className="text-3xl font-semibold tracking-tight text-[#0B1120] tabular-nums sm:text-4xl"
                  >
                    {s.value}
                    {s.suffix}
                  </dd>
                  <dt className="mt-1.5 text-xs leading-snug text-slate-600 sm:text-sm">
                    {s.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
            {/* Warm-gold + sapphire aura harmonizing with the studio portrait */}
            <div
              aria-hidden="true"
              className="absolute -inset-4 -z-10 rounded-[36px] bg-gradient-to-tr from-amber-300/35 via-indigo-400/15 to-blue-400/20 blur-2xl"
            />

            <div
              data-anim
              data-hero-photo
              className="relative rounded-[28px] border border-slate-200/90 bg-white p-2.5 shadow-[0_28px_70px_-28px_rgba(11,17,32,0.24)]"
            >
              <div className="relative aspect-4/5 overflow-hidden rounded-[20px] bg-amber-100/40 ring-1 ring-black/5">
                <Image
                  src="/me/marwen-casual.png"
                  alt="Portrait of Marwen Valeroso"
                  fill
                  preload
                  sizes="(min-width: 1024px) 440px, 90vw"
                  className="scale-[1.03] object-cover object-top"
                />
                {/* Deep midnight bottom scrim to anchor the floating status card */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0B1120]/70 via-[#0B1120]/20 to-transparent"
                />

                {/* Top-left subtle midnight badge */}
                <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#0B1120]/80 px-3 py-1 font-mono text-[11px] font-medium text-white/95 backdrop-blur-md ring-1 ring-white/15">
                  <span className="size-1.5 rounded-full bg-amber-400" />
                  Production · Full-Stack
                </div>

                {/* Floating current-role glass card */}
                <div
                  data-anim
                  data-hero-card
                  className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/65 bg-white/94 p-4 shadow-[0_14px_36px_-12px_rgba(11,17,32,0.34)] backdrop-blur-xl"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wider text-[#254EDB] uppercase">
                      <span className="size-1.5 rounded-full bg-emerald-500" />
                      Currently
                    </p>
                    <span className="font-mono text-[11px] text-slate-400">Sep 2024 — Present</span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#0B1120]">{current.title}</p>
                  <p className="text-xs text-slate-600">{current.place}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sleek midnight Core Stack architectural ribbon */}
        <div
          data-anim
          data-hero-strip
          className="mt-16 flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#0B1120] px-5 py-4 text-white shadow-[0_20px_48px_-24px_rgba(11,17,32,0.55)] sm:mt-20 sm:flex-row sm:items-center sm:justify-between sm:px-7"
        >
          <div className="flex shrink-0 items-center gap-2.5">
            <span className="size-2 rounded-full bg-amber-400" />
            <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-indigo-300 uppercase">
              Core Stack
            </span>
          </div>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-slate-300">
            {coreTechnologies.map((tech, idx) => (
              <li key={tech} className="inline-flex items-center gap-5">
                <span className="transition-colors hover:text-white">{tech}</span>
                {idx < coreTechnologies.length - 1 && (
                  <span
                    className="hidden size-1 rounded-full bg-white/20 sm:inline-block"
                    aria-hidden="true"
                  />
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
