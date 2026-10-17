"use client";

import { useRef, useState } from "react";
import { PlayIcon } from "./Icons";

export default function StudioVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const play = () => {
    const v = ref.current;
    if (!v) return;
    v.controls = true;
    v.play();
    setPlaying(true);
  };

  return (
    <div data-hide-float className="relative h-full min-h-[460px] overflow-hidden bg-olive-deep sm:min-h-[560px] lg:min-h-[620px]">
      <video
        ref={ref}
        className="absolute inset-0 size-full object-cover"
        src="/video/studio.mp4"
        poster="/images/video-poster.jpg"
        playsInline
        preload="none"
        aria-label="Pilates Reformer session at 369 Pilates Bali"
        onEnded={() => setPlaying(false)}
      />
      {!playing && (
        <button
          type="button"
          onClick={play}
          className="group absolute inset-0 flex cursor-pointer items-end bg-gradient-to-t from-black/60 via-transparent to-transparent p-5 text-left text-cream sm:p-6"
        >
          {/* Corner control keeps the client's face clear */}
          <span className="flex items-center gap-4">
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-lime text-olive-deep transition-transform duration-300 group-hover:scale-110">
              <PlayIcon className="ml-1 size-6" />
            </span>
            <span>
              <span className="block font-display text-2xl leading-tight">Pilates Reformer</span>
              <span className="block text-sm text-cream/85">Play video, 1:45</span>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
