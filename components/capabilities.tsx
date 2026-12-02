import {
  Database,
  Layers,
  MonitorSmartphone,
  Server,
  Sparkles,
  Wrench,
} from "lucide-react";
import { capabilities, stack } from "@/lib/data";
import { SectionHeader } from "./ui";

const icons = { backend: Server, data: Database, apps: MonitorSmartphone, ai: Sparkles };

const cardStyles = {
  backend: {
    icon: "bg-blue-500/15 text-blue-300 ring-blue-400/30",
    glow: "bg-blue-500/20",
    hover: "hover:border-blue-400/40",
  },
  data: {
    icon: "bg-teal-500/15 text-teal-300 ring-teal-400/30",
    glow: "bg-teal-500/20",
    hover: "hover:border-teal-400/40",
  },
  apps: {
    icon: "bg-indigo-500/15 text-indigo-300 ring-indigo-400/30",
    glow: "bg-indigo-500/20",
    hover: "hover:border-indigo-400/40",
  },
  ai: {
    icon: "bg-amber-500/15 text-amber-300 ring-amber-400/30",
    glow: "bg-amber-500/20",
    hover: "hover:border-amber-400/40",
  },
} as const;

const stackIcons = {
  "Backend & Data": { icon: Database, color: "text-blue-300" },
  "Frontend & Mobile": { icon: Layers, color: "text-indigo-300" },
  "Languages & Tools": { icon: Wrench, color: "text-amber-300" },
};

export function Capabilities() {
  return (
    <section
      id="capabilities"
      className="relative overflow-hidden border-t border-white/10 bg-[#0B1120] py-24 text-white sm:py-32"
    >
      {/* Subtle architectural line grid & layered sapphire/amber ambient lights */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-obsidian-grid absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_15%,black_25%,transparent_100%)] opacity-80" />
        <div className="absolute -top-40 left-1/4 h-96 w-[38rem] rounded-full bg-indigo-600/20 blur-3xl" />
        <div className="absolute right-[-6%] bottom-10 h-80 w-80 rounded-full bg-amber-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="02"
          eyebrow="Expertise"
          tone="dark"
          title={
            <>
              What I{" "}
              <span className="font-serif text-[1.13em] font-normal tracking-normal text-blue-300 italic">
                engineer.
              </span>
            </>
          }
          intro="End-to-end engineering — from database design and APIs to the web and mobile apps people use."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {capabilities.map((cap) => {
            const key = cap.key as keyof typeof icons;
            const Icon = icons[key];
            const style = cardStyles[key];
            return (
              <article
                key={cap.key}
                data-reveal
                className={`group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/[0.06] sm:p-8 ${style.hover}`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-20 -right-20 size-48 rounded-full opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-100 ${style.glow}`}
                />

                <div className="relative flex items-start justify-between gap-4">
                  <span
                    className={`grid size-11 place-items-center rounded-xl ring-1 transition-transform duration-200 group-hover:scale-105 ${style.icon}`}
                  >
                    <Icon className="size-5" />
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-400">
                    {cap.index}
                  </span>
                </div>

                <h3 className="relative mt-6 text-xl font-semibold tracking-tight text-white">
                  {cap.title}
                </h3>
                <p className="relative mt-2.5 text-sm leading-relaxed text-slate-300/85 sm:text-base">
                  {cap.body}
                </p>

                <ul className="relative mt-auto flex flex-wrap gap-2 pt-6">
                  {cap.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-slate-300 transition-colors group-hover:border-white/20 group-hover:text-white"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {/* Dark-Mode Technical Stack Matrix */}
        <div
          data-reveal
          className="mt-14 overflow-hidden rounded-2xl border border-white/10 bg-[#11192C]/85 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.6)] backdrop-blur-md"
        >
          <div className="flex flex-col justify-between gap-2 border-b border-white/10 bg-white/[0.03] px-6 py-4 sm:flex-row sm:items-center sm:px-8">
            <div className="flex items-center gap-2.5">
              <span className="size-2 rounded-full bg-amber-400" />
              <h3 className="text-sm font-semibold tracking-tight text-white">Technical Stack</h3>
            </div>
            <p className="font-mono text-xs text-slate-400">
              Languages, frameworks &amp; infrastructure used in production
            </p>
          </div>

          <div className="grid divide-y divide-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
            {Object.entries(stack).map(([group, items]) => {
              const meta = stackIcons[group as keyof typeof stackIcons];
              const GroupIcon = meta.icon;
              return (
                <div key={group} className="p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <GroupIcon className={`size-4 ${meta.color}`} />
                      <h4 className="text-sm font-semibold text-white">{group}</h4>
                    </div>
                    <span className="font-mono text-[11px] text-slate-400">
                      {items.length} tools
                    </span>
                  </div>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {items.map((item) => (
                      <li
                        key={item}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-300 transition-all duration-150 hover:border-indigo-400/45 hover:bg-indigo-500/15 hover:text-white"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
