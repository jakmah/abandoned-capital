"use client";

import { useEffect, useRef } from "react";

/**
 * Hero background video. Autoplays muted and looped; when the visitor asks
 * for reduced motion it is paused and the poster (first frame) is shown.
 */
export default function HeroVideo({
  className,
  poster,
}: {
  className?: string;
  poster: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      if (query.matches) {
        video.pause();
        video.currentTime = 0;
      } else {
        video.play().catch(() => {});
      }
    };
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      poster={poster}
      aria-hidden="true"
      tabIndex={-1}
    >
      <source src="/hero-bg.mp4" type="video/mp4" />
    </video>
  );
}
