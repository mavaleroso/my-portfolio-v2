"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import type { Project } from "@/lib/data";

export function Lightbox({ project, onClose }: { project: Project | null; onClose: () => void }) {
  if (!project) return null;
  return <Gallery key={project.name} project={project} onClose={onClose} />;
}

function Gallery({ project, onClose }: { project: Project; onClose: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const [[index, dir], setState] = useState<[number, number]>([0, 0]);
  const count = project.images.length;
  const dragStart = useRef<number | null>(null);

  const go = useCallback(
    (d: number) => setState(([i]) => [(i + d + count) % count, d]),
    [count],
  );

  const { contextSafe } = useGSAP(
    () => {
      gsap.from("[data-lightbox]", { autoAlpha: 0, duration: 0.28, ease: "power2.out" });
    },
    { scope: root },
  );

  // Slide each new screen in from the direction of travel.
  useGSAP(
    () => {
      gsap.fromTo(
        "[data-slide]",
        { xPercent: dir * 4, autoAlpha: 0 },
        { xPercent: 0, autoAlpha: 1, duration: 0.42 },
      );
    },
    { dependencies: [index], scope: root },
  );

  const close = contextSafe(() => {
    gsap.to("[data-lightbox]", {
      autoAlpha: 0,
      duration: 0.28,
      ease: "power2.in",
      onComplete: onClose,
    });
  });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [go, close]);

  return (
    // GSAP scoped selectors only match descendants, so the dialog sits inside the scope.
    <div ref={root}>
      <div
        data-lightbox
        role="dialog"
        aria-modal="true"
        aria-label={`${project.name} gallery`}
        className="fixed inset-0 z-70 flex flex-col bg-[#0b0e15]/95 text-white backdrop-blur-xl"
      >
        {/* Top bar */}
        <div
          data-lb-chrome
          className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3.5 sm:px-8"
        >
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] tracking-wider text-white/50 uppercase">
                {project.domain}
              </span>
              <span className="text-white/25">·</span>
              <span className="truncate text-xs text-white/60">{project.category}</span>
            </div>
            <p className="truncate text-base font-semibold tracking-tight sm:text-lg">
              {project.name}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="hidden items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/85 transition-colors hover:bg-white/15 sm:inline-flex"
              >
                Source <ArrowUpRight className="size-3.5" />
              </a>
            )}
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="hidden items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-[#0b0e15] transition-colors hover:bg-white/90 sm:inline-flex"
              >
                Live demo <ArrowUpRight className="size-3.5" />
              </a>
            )}
            <span className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 font-mono text-xs text-white/75 tabular-nums">
              {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={close}
              aria-label="Close gallery"
              autoFocus
              className="grid size-9 cursor-pointer place-items-center rounded-full border border-white/15 bg-white/10 transition-colors hover:bg-white/20"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>

        {/* Main viewport */}
        <div
          className="relative flex-1 touch-pan-y overflow-hidden"
          onClick={close}
          onPointerDown={(e) => {
            dragStart.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (dragStart.current === null || count < 2) return;
            const dx = e.clientX - dragStart.current;
            dragStart.current = null;
            if (dx < -60) go(1);
            else if (dx > 60) go(-1);
          }}
        >
          <div data-slide className="absolute inset-4 sm:inset-x-24 sm:inset-y-6">
            <Image
              key={index}
              src={project.images[index]}
              alt={`${project.name} screen ${index + 1}`}
              fill
              sizes="100vw"
              draggable={false}
              onClick={(e) => e.stopPropagation()}
              className="rounded-xl object-contain"
            />
          </div>

          {count > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous screen"
                onClick={(e) => {
                  e.stopPropagation();
                  go(-1);
                }}
                className="absolute top-1/2 left-4 z-10 hidden size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/15 bg-white/10 backdrop-blur-md transition-colors hover:bg-white/20 sm:grid"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                aria-label="Next screen"
                onClick={(e) => {
                  e.stopPropagation();
                  go(1);
                }}
                className="absolute top-1/2 right-4 z-10 hidden size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/15 bg-white/10 backdrop-blur-md transition-colors hover:bg-white/20 sm:grid"
              >
                <ChevronRight className="size-5" />
              </button>
            </>
          )}
        </div>

        {/* Bottom filmstrip + keyboard hint */}
        {count > 1 && (
          <div className="border-t border-white/10 bg-black/30 px-4 py-3.5 sm:px-8">
            <div className="mx-auto flex max-w-4xl items-center justify-center gap-2 overflow-x-auto pb-0.5">
              {project.images.map((src, i) => {
                const active = i === index;
                return (
                  <button
                    key={src}
                    type="button"
                    aria-label={`Go to screen ${i + 1}`}
                    onClick={() => setState([i, i > index ? 1 : -1])}
                    className={`relative h-11 w-16 shrink-0 cursor-pointer overflow-hidden rounded-lg border transition-all duration-200 ${
                      active
                        ? "border-white ring-2 ring-white/40 opacity-100"
                        : "border-white/15 opacity-50 hover:opacity-85"
                    }`}
                  >
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes="64px"
                      className="object-cover object-top"
                    />
                  </button>
                );
              })}
            </div>
            <p className="mt-2 hidden text-center font-mono text-[11px] text-white/40 sm:block">
              Use ← → keys to browse · ESC to close
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
