"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiMaximize2 } from "react-icons/fi";

import { WorkPhoto } from "@/data";
import { cn } from "@/utils/cn";
import { Box } from "@/utils/zoomRects";

import { Dialog } from "./ui/Dialog";
import { Window } from "./ui/Window";

const WorkPhotos = ({ photos }: { photos: WorkPhoto[] }) => {
  const [index, setIndex] = useState(0);
  const [from, setFrom] = useState<Box | null>(null);
  const touch = useRef<React.Touch | null>(null);
  const photo = photos[index];
  const move = (by: number) => setIndex((i) => (i + by + photos.length) % photos.length);
  const controls = photos.length > 1 && (
    <div className="flex items-center justify-between gap-2 border-t-2 border-ink bg-paper p-2">
      <div className="flex min-w-0 gap-1 sm:gap-2">
        {photos.map((item, i) => (
          <button
            type="button"
            key={item.src}
            aria-label={`Show photo: ${item.caption}`}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className={cn(
              "relative aspect-[4/3] min-h-7 w-11 min-w-0 border-2 lg:w-14",
              i === index ? "border-ink shadow-retro-sm" : "border-ash opacity-70 hover:opacity-100",
            )}
          >
            <Image unoptimized fill src={item.src} alt="" className="object-cover" style={{ objectPosition: item.position }} />
          </button>
        ))}
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <button type="button" aria-label="Previous photo" className="btn-retro btn-paper p-1.5" onClick={() => move(-1)}>
          <FiChevronLeft aria-hidden size={18} />
        </button>
        <span aria-live="polite" aria-atomic="true" className="font-mono text-xs tabular-nums max-[439px]:sr-only md:max-lg:sr-only">
          <span className="sr-only">{photo.caption}, photo </span>
          {index + 1} / {photos.length}
        </span>
        <button type="button" aria-label="Next photo" className="btn-retro btn-paper p-1.5" onClick={() => move(1)}>
          <FiChevronRight aria-hidden size={18} />
        </button>
      </div>
    </div>
  );

  return (
    <Window
      title={photo.caption}
      animateEntrance={false}
      className="self-start max-[359px]:[&_.titlebar-stripes+span]:tracking-normal"
    >
      <div
        role="group"
        aria-label="Work photos"
        onKeyDown={(event) => {
          if (photos.length < 2 || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }}
        onTouchStart={(event) => {
          touch.current = event.touches.length === 1 ? event.touches[0] : null;
        }}
        onTouchEnd={(event) => {
          if (!touch.current) return;
          const dx = event.changedTouches[0].clientX - touch.current.clientX;
          const dy = event.changedTouches[0].clientY - touch.current.clientY;
          if (Math.abs(dx) > Math.max(45, Math.abs(dy))) move(dx < 0 ? 1 : -1);
          touch.current = null;
        }}
      >
        <button
          type="button"
          aria-label={`View full photo: ${photo.caption}`}
          aria-haspopup="dialog"
          onClick={(event) => setFrom(event.currentTarget.getBoundingClientRect())}
          className="group relative block aspect-[3/2] w-full touch-pan-y touch-pinch-zoom overflow-hidden bg-steel-wash"
        >
          <Image
            unoptimized
            fill
            src={photo.src}
            alt={photo.alt}
            className={
              photo.showFull
                ? "object-contain"
                : "object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
            }
            style={{ objectPosition: photo.position }}
          />
          <span className="absolute bottom-3 right-3 border-2 border-ink bg-paper p-2 shadow-retro-sm group-hover:bg-steel-wash">
            <FiMaximize2 aria-hidden size={16} />
          </span>
        </button>
        {controls}
        <Dialog
          open={!!from}
          onClose={() => setFrom(null)}
          from={from}
          title={photo.caption}
          className="w-[min(95vw,60rem)] max-w-none"
        >
          {from && (
            <div className="-m-5 bg-neutral-900 sm:-m-6">
              <Image
                unoptimized
                src={photo.src}
                width={photo.width}
                height={photo.height}
                alt={photo.alt}
                className="max-h-[min(75dvh,calc(100dvh-8rem))] w-full touch-pan-y touch-pinch-zoom object-contain"
              />
              {controls}
            </div>
          )}
        </Dialog>
      </div>
    </Window>
  );
};

export default WorkPhotos;
