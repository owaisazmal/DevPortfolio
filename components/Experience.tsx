"use client";

import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { FiCpu, FiGrid, FiSmartphone } from "react-icons/fi";

import { Job, workExperience } from "@/data";
import { cn } from "@/utils/cn";

import RoverTrail from "./RoverTrail";
import WorkPhotos from "./WorkPhotos";
import { SectionHeading } from "./ui/SectionHeading";

const filters = [
  { name: "All", icon: FiGrid },
  { name: "Robotics", icon: FiCpu },
  { name: "iOS", icon: FiSmartphone },
] as const;

const Experience = () => {
  const [track, setTrack] = useState<Job["track"] | "All">("All");
  const jobs = workExperience.filter((job) => track === "All" || track === job.track);

  useEffect(() => {
    const onJob = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      const job = workExperience.find((item) => item.id === id);
      if (!job) return;
      // Find File can select a role that's currently filtered out.
      flushSync(() => setTrack(job.track));
      const entry = document.getElementById(job.id);
      entry?.focus({ preventScroll: true });
      entry?.scrollIntoView({ block: "start" });
    };
    window.addEventListener("portfolio:job", onJob);
    return () => window.removeEventListener("portfolio:job", onJob);
  }, []);

  return (
    <section id="workExperience" className="-scroll-mt-10 py-20 md:-scroll-mt-16 md:py-28">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-16">
        <SectionHeading index="02" label="Experience" className="mb-0 md:mb-0">
          My work <em className="text-steel">experience</em>.
        </SectionHeading>
        <div role="group" aria-label="Filter experience by field" className="flex border-2 border-ink bg-paper shadow-retro">
          {filters.map(({ name, icon: Icon }) => (
            <button
              key={name}
              type="button"
              onClick={() => setTrack(name)}
              aria-pressed={track === name}
              className={cn(
                "flex items-center gap-2 border-r-2 border-ink px-3 py-3 font-mono text-xs font-semibold uppercase tracking-wider last:border-r-0 sm:px-5",
                track === name ? "bg-ink text-paper" : "hover:bg-steel-wash",
              )}
            >
              <Icon aria-hidden size={16} />
              <span className={name === "iOS" ? "normal-case" : undefined}>{name}</span>
            </button>
          ))}
        </div>
        <span className="sr-only" aria-live="polite">
          {jobs.length} roles shown for {track === "All" ? "both fields" : track}
        </span>
      </div>

      <div className="relative">
        <RoverTrail />
        <ol className="space-y-16 pl-14 sm:pl-24 md:space-y-20 lg:pl-32">
          {jobs.map((job) => {
            const Icon = job.track === "Robotics" ? FiCpu : FiSmartphone;
            return (
              <li
                key={job.id}
                id={job.id}
                tabIndex={-1}
                className="grid scroll-mt-8 items-center gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-8 lg:gap-14"
              >
                <div className={cn("contents min-w-0 md:block", !job.photos.length && "md:col-span-full md:max-w-2xl")}>
                  <div>
                    <p className="relative flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-steel-deep">
                      <span aria-hidden className="absolute right-full w-8 border-t border-steel/60 sm:w-14 lg:w-[4.5rem]" />
                      <span aria-hidden className="rover-stop h-2.5 w-2.5 rounded-full border-2 border-paper bg-steel-deep ring-1 ring-steel" />
                      {job.date}
                    </p>
                    <h3 className="mt-3 font-serif text-4xl leading-tight lg:text-5xl">{job.org}</h3>
                    <p className="mt-2 flex items-center gap-2 font-mono text-sm font-semibold text-steel-deep">
                      <Icon aria-hidden size={17} />
                      {job.role}
                    </p>
                  </div>
                  <div className="order-last md:mt-5">
                    <ul aria-label="Technical contributions" className="list-[square] space-y-3 pl-4 text-[15px] leading-relaxed text-ink-soft marker:text-steel-deep">
                      {job.highlights.map(({ lead, detail }) => (
                        <li key={lead} className="pl-1">
                          <strong className="font-semibold text-ink">{lead}</strong> {detail}
                        </li>
                      ))}
                    </ul>
                    <ul aria-label="Skills" className="mt-5 flex flex-wrap gap-x-3 gap-y-1 border-t-2 border-dotted border-ash pt-3 font-mono text-xs">
                      {job.tools.map((tool) => (
                        <li key={tool} className="flex items-center gap-3 before:h-1 before:w-1 before:bg-steel first:before:hidden">
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                {job.photos.length > 0 && <WorkPhotos photos={job.photos} />}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
