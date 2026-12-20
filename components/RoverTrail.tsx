"use client";

import { useEffect, useRef } from "react";

import { roverOffset } from "@/utils/rover";

// A pixel drawing of Hido I, with the arm folded back over the chassis.
const Rover = () => (
  <svg viewBox="0 0 44 46" shapeRendering="crispEdges" className="w-full" fill="#20232a">
    <path fill="rgb(var(--ink) / .18)" d="M3 34h9v-2h21v2h8v4h-5v3H24v3h-9v-3H8v-3H3z" />
    <path d="M11 18V9h1V8h3v1h4v1h3V8h-1V5h-1V2h1V1h4v1h1v3h-1v2h1v3h1v3h1v2h-1v1h-6v-1h-4v-1h-2v4z" />
    <path fill="#647487" d="M12 17v-7h1V9h2v1h4v1h3v1h3v1h-5v-1h-4v-1h-3v6zM21 3h2v3h1v3h1v3h-1V9h-1V6h-1V4h-1z" />
    <path fill="#ef8054" d="M22 2h2v2h-2zM25 13h2v2h-2z" />
    <path d="M7 25v-5h1v-2h2v-1h3v-1h9v1h5v1h4v1h2v2h1v2h1v5h-1v1h-4v2h-8v1h-5v-1h-4v-2h-3v-2H8v-2z" />
    <path fill="#516071" d="M8 24v-4h2v-2h5v-1h6v1h6v1h4v1h1v2h1v2h1v3h-2v1h-5v1h-4v-5h-2v-2h-3v-1h-4v-1h-3v1h-1v3z" />
    <path fill="#a8becd" d="M10 19v-1h5v-1h5v1h-4v1h4v1h3v2h-2v-1h-3v-1h-5v-1zM23 22h8v1h-8z" />
    <path d="M25 24h8v2h-8zM24 20v-4h1v-1h4v1h1v4z" />
    <path fill="#fffbe7" d="M25 16h4v1h-4zM19 24h2v4h-2zM26 24h4v1h-4z" />
    <path fill="#ef8054" d="M25 17h4v2h-4zM31 24h1v1h-1z" />
    <path d="M3 31v-7h2v-1h7v2H8v2H6v4zM8 35v-7h3v-1h5v2h2v3h-3v-2h-3v5zM16 39v-7h2v-3h5v3h-2v7zM32 28h4v-2h4v7h-4v-3h-4z" />
    <path fill="#8698aa" d="M4 25h3v1H4zM9 29h4v1H9zM17 33h3v1h-3zM34 28h5v1h-5z" />
    {[[22, 26], [28, 28], [1, 26], [8, 31], [16, 35], [36, 30]].map(([x, y]) => (
      <g key={x} transform={`translate(${x} ${y})`}>
        <path d="M0 2h1V1h1V0h3v1h1v1h1v6H6v1H5v1H2V9H1V8H0z" />
        <path fill="#738293" d="M1 3h1V2h2v1h1v4H4v1H2V7H1z" />
        <path d="M2 4h2v2H2z" />
        <path d="M5.5 2v6" stroke="#acbdc9" strokeDasharray="1 2" strokeDashoffset="var(--tread, 0)" />
      </g>
    ))}
  </svg>
);

const RoverTrail = () => {
  const trail = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = trail.current;
    if (!el) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let previous = -1;

    const draw = () => {
      frame = 0;
      const { top, height } = el.getBoundingClientRect();
      const offset = motion.matches ? 0 : roverOffset(top, height, window.innerHeight);
      if (previous === offset) return;
      previous = offset;
      el.style.setProperty("--distance", `${offset}px`);
      el.style.setProperty("--tread", String(Math.floor(offset / 4) % 3));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(el);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    draw();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <div aria-hidden ref={trail} className="rover-trail absolute bottom-5 left-0 top-2 w-11 sm:w-16 lg:w-20">
      <div className="absolute inset-x-0 top-0 z-10 translate-y-[calc(var(--distance,0px)-50%)]">
        <Rover />
      </div>
    </div>
  );
};

export default RoverTrail;
