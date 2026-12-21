"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import { roverKeyframes, roverOffset, roverPath } from "@/utils/rover";

// ViewTimeline isn't declared in the project's TypeScript DOM library yet.
declare const ViewTimeline: new (options: { subject: Element; inset: string }) => AnimationTimeline;

const RoverTrail = () => {
  const trail = useRef<HTMLDivElement>(null);
  const vehicle = useRef<HTMLDivElement>(null);
  const treads = useRef<HTMLSpanElement>(null);
  const curve = useRef<SVGPathElement>(null);

  useEffect(() => {
    const route = trail.current;
    const rover = vehicle.current;
    const wheels = treads.current;
    const path = curve.current;
    const list = route?.parentElement;
    const projects = document.getElementById("projects");
    if (!route || !rover || !wheels || !path || !list || !projects) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timeline = typeof ViewTimeline === "function" && CSS.supports("animation-range: contain")
      ? new ViewTimeline({ subject: route, inset: "50%" })
      : null;
    let animations: Animation[] = [];
    let currentPath = "";
    let top = 0;
    let height = 0;
    let projectsTop = 0;
    let viewport = 0;
    let previous = -1;

    // Browsers without scroll timelines seek the same precomputed animation.
    const seek = () => {
      const offset = roverOffset(top - window.scrollY, height, viewport);
      if (offset === previous) return;
      previous = offset;
      for (const animation of animations) animation.currentTime = offset;
    };

    const animate = () => {
      for (const animation of animations) animation.cancel();
      animations = [];
      if (motion.matches) return;
      const timing = (iterations = 1) => ({
        fill: "both" as const,
        iterations,
        ...(timeline ? { timeline, rangeStart: "contain 0%", rangeEnd: "contain 100%" } : { duration: height / iterations }),
      });
      animations = [
        rover.animate(roverKeyframes(path, projectsTop, viewport), timing()),
        wheels.animate({ transform: ["translateY(0)", "translateY(6.25%)"] }, timing(height / 56)),
      ];
      if (!timeline) {
        for (const animation of animations) animation.pause();
        previous = -1;
        seek();
      }
    };

    const measure = () => {
      const rect = route.getBoundingClientRect();
      const section = projects.getBoundingClientRect();
      const dates = Array.from(list.querySelectorAll(".rover-stop"), (node) => {
        const stop = node.getBoundingClientRect();
        return stop.top + stop.height / 2 - rect.top;
      });
      top = rect.top + window.scrollY;
      height = section.bottom - rect.top - parseFloat(getComputedStyle(projects).paddingBottom);
      viewport = document.documentElement.clientHeight;
      projectsTop = section.top - rect.top;
      const d = roverPath(rect.width, height, dates, projectsTop, viewport);
      if (currentPath !== d) {
        currentPath = d;
        route.style.height = `${height}px`;
        path.setAttribute("d", d);
        animate();
      } else if (!timeline) {
        seek();
      }
    };

    const observer = new ResizeObserver(measure);
    observer.observe(list);
    observer.observe(projects);
    if (!timeline) {
      observer.observe(document.body);
      window.addEventListener("scroll", seek, { passive: true });
    }
    window.addEventListener("resize", measure);
    motion.addEventListener("change", animate);
    measure();
    return () => {
      for (const animation of animations) animation.cancel();
      observer.disconnect();
      window.removeEventListener("scroll", seek);
      window.removeEventListener("resize", measure);
      motion.removeEventListener("change", animate);
    };
  }, []);

  return (
    <div aria-hidden ref={trail} className="rover-trail absolute left-0 top-2 w-12 sm:w-20 lg:w-28">
      <svg className="absolute inset-0 h-full w-full overflow-visible" fill="none">
        <path ref={curve} stroke="currentColor" className="text-steel-deep" strokeWidth="2.5" strokeDasharray="3 7" strokeLinecap="round" />
        <circle cx="50%" cy="100%" r="6" className="fill-paper stroke-ink" strokeWidth="2" />
        <circle cx="50%" cy="100%" r="2.5" className="fill-steel-deep" />
      </svg>
      <div className="rover-anchor">
        <div ref={vehicle} className="rover-vehicle">
          <Image unoptimized src="./experience/hido-ink.svg" alt="" width={100} height={124} className="w-full" />
          <span className="rover-wheels">
            <span ref={treads} className="rover-treads" />
          </span>
        </div>
      </div>
    </div>
  );
};

export default RoverTrail;
