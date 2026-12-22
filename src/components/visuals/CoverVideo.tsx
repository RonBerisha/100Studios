"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * Muted, looping screen recording used as a project cover.
 * - Plays only while on screen, and pauses in hidden tabs.
 * - Reduced-motion visitors and Save-Data connections get the poster frame only.
 * - The file is not attached until the card is close to the viewport.
 */
export function CoverVideo({
  src,
  poster,
  label,
  className,
  eager = false,
}: {
  src: string;
  poster: string;
  label: string;
  className?: string;
  eager?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const visible = useRef(false);
  const allowed = useRef(false);
  const [load, setLoad] = useState(false);

  const sync = () => {
    const video = ref.current;
    if (!video || !allowed.current) return;
    if (visible.current && !document.hidden) video.play().catch(() => {});
    else video.pause();
  };

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    // Poster only: the source is never attached and nothing plays
    if (reduce || conn?.saveData) return;
    allowed.current = true;

    const near = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setLoad(true);
      },
      { rootMargin: eager ? "100% 0px" : "600px 0px" },
    );
    const onScreen = new IntersectionObserver(
      ([entry]) => {
        visible.current = entry.isIntersecting;
        sync();
      },
      { threshold: 0.15 },
    );
    near.observe(video);
    onScreen.observe(video);
    document.addEventListener("visibilitychange", sync);
    return () => {
      near.disconnect();
      onScreen.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
     
  }, [eager]);

  // A <source> added after mount needs load() before it plays
  useEffect(() => {
    if (!load) return;
    ref.current?.load();
    sync();
     
  }, [load]);

  return (
    <video
      ref={ref}
      className={cn("absolute inset-0 size-full object-cover object-top", className)}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      disablePictureInPicture
    >
      {load && <source src={src} type="video/mp4" />}
    </video>
  );
}
