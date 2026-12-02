import { Briefcase, Download, GraduationCap } from "lucide-react";
import { journey, profile } from "@/lib/data";
import { button, SectionHeader } from "./ui";

export function Journey() {
  return (
    <section id="journey" className="border-t border-slate-200/90 bg-[#F8F7F4] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Sticky editorial left column on desktop */}
          <div className="lg:sticky lg:top-28 lg:col-span-4">
            <SectionHeader
              index="03"
              eyebrow="Experience"
              title={
                <>
                  Where I&apos;ve{" "}
                  <span className="font-serif text-[1.13em] font-normal tracking-normal text-[#254EDB] italic">
                    worked.
                  </span>
                </>
              }
              intro="7+ years delivering mission-critical government systems and client web & mobile products."
            />

            <div
              data-reveal
              className="mt-8 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_8px_24px_-16px_rgba(11,17,32,0.1)]"
            >
              <p className="font-mono text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                Career Snapshot
              </p>
              <div className="mt-3 grid grid-cols-2 gap-3 border-b border-slate-200/80 pb-4">
                <div>
                  <p className="text-2xl font-semibold tracking-tight text-[#0B1120] tabular-nums">
                    6+ yrs
                  </p>
                  <p className="text-xs text-slate-500">Public Sector IT</p>
                </div>
                <div>
                  <p className="text-2xl font-semibold tracking-tight text-[#0B1120] tabular-nums">
                    Full-Stack
                  </p>
                  <p className="text-xs text-slate-500">Web, Mobile &amp; APIs</p>
                </div>
              </div>
              <a
                href={profile.cv}
                download
                className={`${button.primary} mt-4 w-full justify-center text-xs`}
              >
                Download full résumé <Download className="size-3.5" />
              </a>
            </div>
          </div>

          {/* Right column: architectural vertical timeline */}
          <div className="relative lg:col-span-8">
            <div
              aria-hidden="true"
              className="absolute top-6 bottom-6 left-[19px] w-px bg-gradient-to-b from-[#254EDB]/70 via-slate-300 to-slate-200 sm:left-[23px]"
            />

            <ol className="space-y-6">
              {journey.map((item, i) => {
                const isCurrent = i === 0;
                const isEdu = item.kind === "edu";
                const Icon = isEdu ? GraduationCap : Briefcase;

                return (
                  <li key={item.title} data-reveal className="relative pl-13 sm:pl-16">
                    {/* Timeline node */}
                    <span
                      className={`absolute top-6 left-0 grid size-10 place-items-center rounded-full border sm:size-12 ${
                        isCurrent
                          ? "border-indigo-300 bg-[#254EDB] text-white shadow-[0_0_0_5px_rgba(37,78,219,0.14)]"
                          : isEdu
                            ? "border-amber-200 bg-amber-50 text-amber-700 shadow-xs"
                            : "border-slate-300 bg-white text-[#0B1120] shadow-xs"
                      }`}
                    >
                      <Icon className="size-4 sm:size-[18px]" />
                    </span>

                    <div className="surface-card surface-card-hover rounded-2xl p-6 sm:p-7">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-medium text-slate-600 ring-1 ring-slate-200/80">
                          {item.period}
                        </span>
                        {isCurrent ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-emerald-200">
                            <span className="size-1.5 rounded-full bg-emerald-500" />
                            {item.badge}
                          </span>
                        ) : isEdu ? (
                          <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-800 ring-1 ring-amber-200">
                            {item.badge}
                          </span>
                        ) : (
                          <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-[#254EDB] ring-1 ring-indigo-200/70">
                            {item.badge}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-4 text-lg font-semibold tracking-tight text-[#0B1120] sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-slate-500">{item.place}</p>

                      <ul className="mt-5 space-y-2.5 border-t border-slate-200/80 pt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                        {item.points.map((point) => (
                          <li key={point} className="flex gap-3">
                            <span
                              className={`mt-2 size-1.5 shrink-0 rounded-full ${
                                isCurrent
                                  ? "bg-[#254EDB]"
                                  : isEdu
                                    ? "bg-amber-400"
                                    : "bg-slate-300"
                              }`}
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
