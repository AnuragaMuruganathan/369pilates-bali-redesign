"use client";

import { useEffect, useRef } from "react";

/** Muted studio loop for the hero; stays on its poster frame under reduced motion. */
export default function HeroLoop() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => (mq.matches ? v.pause() : v.play().catch(() => {}));
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <video
      ref={ref}
      className="absolute inset-0 size-full object-cover object-[50%_35%]"
      src="/video/hero-loop.mp4"
      poster="/images/hero-loop-poster.jpg"
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
    />
  );
}
