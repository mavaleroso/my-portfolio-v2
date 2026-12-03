"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Expand, Images, Lock, Sparkles } from "lucide-react";
import { projects, type Project, type ProjectGroup } from "@/lib/data";
import { Lightbox } from "./lightbox";
import { SectionHeader } from "./ui";

const groups: ProjectGroup[] = ["All", "Systems", "Web Apps", "Mobile & AI"];

function ProjectStage({
  project,
  onOpen,
  spotlight = false,
}: {
  project: Project;
  onOpen: () => void;
  spotlight?: boolean;
}) {
  const screenLabel =
    project.images.length === 1 ? "1 screen" : `${project.images.length} screens`;

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Open ${project.name} gallery`}
      className={`relative w-full cursor-pointer overflow-hidden bg-gradient-to-br from-[#EAEFF9] via-[#F2F4FA] to-[#F8F7F4] p-4 text-left sm:p-6 ${
        spotlight
          ? "aspect-16/10 border-b border-slate-200/80 lg:aspect-auto lg:h-full lg:border-r lg:border-b-0"
          : "aspect-16/10 border-b border-slate-200/80"
      }`}
    >
      <div
        aria-hidden="true"
        className="bg-dot-grid pointer-events-none absolute inset-0 opacity-50"
      />

      {project.portrait ? (
        <div className="relative flex h-full w-full items-center justify-center">
          <div className="relative h-full w-auto aspect-[9/19] overflow-hidden rounded-[22px] border-[4px] border-[#0B1120] bg-[#0B1120] shadow-[0_20px_44px_-14px_rgba(11,17,32,0.42)] transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-[1.02]">
            <div
              aria-hidden="true"
              className="absolute top-1.5 left-1/2 z-10 h-1.5 w-10 -translate-x-1/2 rounded-full bg-[#0B1120]/70"
            />
            <Image
              src={project.cover}
              alt={`${project.name} mobile interface`}
              fill
              sizes="220px"
              className="object-cover object-top"
            />
          </div>
        </div>
      ) : (
        <div className="relative flex h-full w-full flex-col overflow-hidden rounded-xl border border-slate-300/75 bg-white shadow-[0_18px_40px_-18px_rgba(11,17,32,0.24)] transition-transform duration-500 ease-out group-hover:-translate-y-0.5">
          {/* Minimalist browser chrome */}
          <div className="flex h-7 shrink-0 items-center justify-between border-b border-slate-200/90 bg-slate-50 px-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="size-2 rounded-full bg-rose-300/85" />
              <span className="size-2 rounded-full bg-amber-300/85" />
              <span className="size-2 rounded-full bg-emerald-300/85" />
            </div>
            <span className="truncate font-mono text-[10px] font-medium text-slate-400">
              {project.domain}
            </span>
            <span className="w-8" aria-hidden="true" />
          </div>

          <div className="relative flex-1 overflow-hidden bg-white">
            <Image
              src={project.cover}
              alt={`${project.name} interface preview`}
              fill
              sizes={spotlight ? "(min-width: 1024px) 640px, 100vw" : "(min-width: 768px) 520px, 100vw"}
              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </div>
        </div>
      )}

      <span className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/95 px-3 py-1 text-xs font-medium text-[#0B1120] shadow-sm backdrop-blur-md transition-all duration-200 group-hover:border-[#0B1120] group-hover:bg-[#0B1120] group-hover:text-white">
        <Images className="size-3.5" />
        <span>{screenLabel}</span>
        <Expand className="size-3 opacity-60 transition-opacity group-hover:opacity-100" />
      </span>
    </button>
  );
}

function ProjectCard({
  project,
  onOpen,
  spotlight = false,
}: {
  project: Project;
  onOpen: () => void;
  spotlight?: boolean;
}) {
  if (spotlight) {
    return (
      <article className="surface-card surface-card-hover group grid overflow-hidden rounded-[24px] md:col-span-2 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ProjectStage project={project} onOpen={onOpen} spotlight />
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-[#254EDB] ring-1 ring-indigo-200/80">
                <Sparkles className="size-3" />
                Flagship Project
              </span>
              <span className="font-mono text-[11px] font-medium tracking-wider text-slate-400 uppercase">
                {project.domain}
              </span>
            </div>

            <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[#0B1120] transition-colors group-hover:text-[#254EDB] sm:text-[1.65rem]">
              {project.name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {project.description}
            </p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-lg border border-slate-200 bg-[#F8F7F4] px-3 py-1 text-xs font-medium text-slate-700"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-5">
            <button
              type="button"
              onClick={onOpen}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#0B1120] px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#17213A]"
            >
              <Images className="size-3.5" />
              Explore gallery ({project.images.length})
            </button>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-[#0B1120] transition-colors hover:border-indigo-300 hover:text-[#254EDB]"
              >
                Source code <ArrowUpRight className="size-3.5" />
              </a>
            )}
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2.5 text-xs font-semibold text-[#254EDB] transition-colors hover:bg-indigo-100"
              >
                Live demo <ArrowUpRight className="size-3.5" />
              </a>
            )}
            {!project.github && !project.link && (
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-[#F8F7F4] px-3.5 py-2.5 text-xs font-medium text-slate-500">
                <Lock className="size-3" />
                Internal production
              </span>
            )}
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="surface-card surface-card-hover group flex flex-col overflow-hidden rounded-2xl">
      <ProjectStage project={project} onOpen={onOpen} />

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-medium tracking-wider text-slate-400 uppercase">
            {project.domain}
          </span>
          {project.featured && (
            <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-medium text-[#254EDB] ring-1 ring-indigo-200/80">
              Featured
            </span>
          )}
        </div>

        <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-[#0B1120] transition-colors group-hover:text-[#254EDB] sm:text-xl">
          {project.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-slate-200/90 bg-[#F8F7F4] px-2.5 py-0.5 text-xs font-medium text-slate-600"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4 text-sm font-medium">
            <div className="flex flex-wrap items-center gap-4">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-slate-700 transition-colors hover:text-[#254EDB]"
                >
                  Source code <ArrowUpRight className="size-3.5" />
                </a>
              )}
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#254EDB] transition-colors hover:text-[#0B1120]"
                >
                  Live demo <ArrowUpRight className="size-3.5" />
                </a>
              )}
              {!project.github && !project.link && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
                  <Lock className="size-3" />
                  Internal production
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={onOpen}
              className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-[#0B1120]"
            >
              <Images className="size-3.5" />
              Gallery
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const [activeGroup, setActiveGroup] = useState<ProjectGroup>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const counts = useMemo(() => {
    const map: Record<ProjectGroup, number> = {
      All: projects.length,
      Systems: 0,
      "Web Apps": 0,
      "Mobile & AI": 0,
    };
    for (const p of projects) map[p.group] += 1;
    return map;
  }, []);

  const visibleProjects = useMemo(
    () => (activeGroup === "All" ? projects : projects.filter((p) => p.group === activeGroup)),
    [activeGroup],
  );

  return (
    <section id="work" className="border-t border-slate-200/90 bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="04"
          eyebrow="Selected Work"
          title={
            <>
              Systems &amp; apps{" "}
              <span className="font-serif text-[1.13em] font-normal tracking-normal text-[#254EDB] italic">
                in production.
              </span>
            </>
          }
          intro="A curated selection of systems and applications built for government operations, healthcare and private clients."
        >
          <div
            data-reveal
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap gap-1 rounded-2xl border border-slate-200 bg-[#F8F7F4] p-1"
          >
            {groups.map((group) => {
              const active = activeGroup === group;
              return (
                <button
                  key={group}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveGroup(group)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-medium transition-all duration-200 sm:text-sm ${
                    active
                      ? "bg-[#0B1120] text-white shadow-[0_2px_8px_-2px_rgba(11,17,32,0.3)]"
                      : "text-slate-600 hover:text-[#0B1120]"
                  }`}
                >
                  <span>{group}</span>
                  <span
                    className={`font-mono text-[11px] ${
                      active ? "text-amber-300" : "text-slate-400"
                    }`}
                  >
                    {counts[group]}
                  </span>
                </button>
              );
            })}
          </div>
        </SectionHeader>

        <div data-reveal className="mt-12 grid gap-7 md:grid-cols-2">
          {visibleProjects.map((project, idx) => (
            <ProjectCard
              key={project.name}
              project={project}
              spotlight={activeGroup === "All" && idx === 0}
              onOpen={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </div>

      <Lightbox project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
