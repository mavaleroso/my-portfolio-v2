import Image from "next/image";
import {
  CodeXml,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { profile } from "@/lib/data";
import { SectionHeader } from "./ui";

const principles = [
  {
    index: "01",
    icon: ShieldCheck,
    accent: "from-[#254EDB] to-indigo-400",
    badge: "bg-indigo-50 text-[#254EDB] ring-indigo-200/80",
    title: "Reliability first",
    body: "Government and financial systems taught me that uptime, security and correct data aren't optional.",
  },
  {
    index: "02",
    icon: Sparkles,
    accent: "from-amber-500 to-amber-300",
    badge: "bg-amber-50 text-amber-700 ring-amber-200/80",
    title: "AI as leverage",
    body: "AI models speed up how I explore, write, test and review code. Judgment and accountability stay with me.",
  },
  {
    index: "03",
    icon: CodeXml,
    accent: "from-teal-600 to-cyan-400",
    badge: "bg-teal-50 text-teal-700 ring-teal-200/80",
    title: "Built to be maintained",
    body: "Clean, readable code and clear APIs, so the next engineer can pick it up and move fast.",
  },
];

const facts = [
  { icon: MapPin, label: "Location", value: profile.location },
  {
    icon: GraduationCap,
    label: "Education",
    value: "BS Information Technology, Father Saturnino Urios University",
  },
  { icon: Languages, label: "Languages", value: "English, Tagalog, Bisaya" },
  { icon: Mail, label: "Direct Email", value: profile.email, href: `mailto:${profile.email}` },
];

export function About() {
  return (
    <section id="about" className="border-t border-slate-200/90 bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div data-reveal className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
            {/* Soft ice-blue ambient bloom matching the formal studio portrait */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 -z-10 rounded-[34px] bg-gradient-to-br from-sky-200/45 via-indigo-200/20 to-transparent blur-2xl"
            />
            <div className="rounded-[28px] border border-slate-200/90 bg-[#F8F7F4] p-2.5 shadow-[0_24px_60px_-28px_rgba(11,17,32,0.18)]">
              <div className="relative aspect-4/5 overflow-hidden rounded-[20px] bg-sky-50 ring-1 ring-black/5">
                <Image
                  src="/me/marwen-formal.png"
                  alt="Marwen Valeroso in a formal suit"
                  fill
                  sizes="(min-width: 1024px) 420px, 90vw"
                  className="scale-[1.06] object-cover object-[50%_12%]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0B1120]/75 via-[#0B1120]/25 to-transparent"
                />
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#0B1120]/85 px-4 py-3 text-white backdrop-blur-xl">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{profile.name}</p>
                    <p className="truncate text-xs text-slate-300">
                      Systems &amp; Full-Stack Engineer
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-amber-400/30 bg-amber-400/15 px-2.5 py-1 font-mono text-[11px] font-medium text-amber-300">
                    7+ yrs
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pt-1">
            <SectionHeader
              index="01"
              eyebrow="About"
              title={
                <>
                  Building software people{" "}
                  <span className="font-serif text-[1.13em] font-normal tracking-normal text-[#254EDB] italic">
                    rely on
                  </span>{" "}
                  every day.
                </>
              }
            />

            <div
              data-reveal
              className="mt-6 space-y-4 text-base leading-relaxed text-slate-600 sm:text-lg"
            >
              <p>
                I started at DSWD Caraga keeping the Accounting Information System secure and
                running, then moved into designing and building the web applications and APIs
                behind government operations. Alongside that, I&apos;ve delivered web and mobile
                products for freelance clients.
              </p>
              <p>
                Today I combine that experience with AI models in my daily engineering work —
                to move faster while keeping code clean, maintainable and dependable.
              </p>
            </div>

            <dl className="mt-9 grid gap-3.5 sm:grid-cols-2">
              {facts.map(({ icon: Icon, label, value, href }) => (
                <div
                  key={label}
                  data-reveal
                  className="flex items-start gap-3.5 rounded-2xl border border-slate-200/90 bg-[#F8F7F4]/85 p-4 transition-all duration-200 hover:border-indigo-200 hover:bg-white hover:shadow-[0_10px_28px_-16px_rgba(11,17,32,0.12)]"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white text-[#254EDB] shadow-2xs ring-1 ring-slate-200">
                    <Icon className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <dt className="font-mono text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                      {label}
                    </dt>
                    <dd className="mt-1 text-sm leading-snug font-medium text-[#0B1120] wrap-break-word">
                      {href ? (
                        <a href={href} className="transition-colors hover:text-[#254EDB]">
                          {value}
                        </a>
                      ) : (
                        value
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {principles.map(({ index, icon: Icon, accent, badge, title, body }) => (
            <div
              key={title}
              data-reveal
              className="surface-card surface-card-hover group relative overflow-hidden rounded-2xl p-6 sm:p-7"
            >
              <div
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${accent} opacity-75 transition-opacity duration-300 group-hover:opacity-100`}
              />
              <div className="flex items-center justify-between">
                <span className={`grid size-10 place-items-center rounded-xl ring-1 ${badge}`}>
                  <Icon className="size-5" />
                </span>
                <span className="font-mono text-xs font-medium text-slate-400">{index}</span>
              </div>
              <h3 className="mt-5 text-base font-semibold tracking-tight text-[#0B1120]">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
