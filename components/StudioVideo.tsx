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
    // Fills its parent, which sets the height
    <div data-hide-float className="relative size-full overflow-hidden bg-olive-deep">
      <video
        ref={ref}
        // The clip is portrait: crop the poster to fill the frame, show the whole picture once playing
        className={`absolute inset-0 size-full ${playing ? "object-contain" : "object-cover object-[50%_62%]"}`}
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
          className="group absolute inset-0 flex cursor-pointer items-end bg-gradient-to-t from-black/55 via-transparent to-transparent p-5 text-left text-cream sm:p-7"
        >
          {/* Corner control keeps the client's face clear */}
          <span className="flex items-center gap-4">
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-cream/90 text-olive-deep transition-[transform,background-color] duration-300 group-hover:scale-110 group-hover:bg-lime">
              <PlayIcon className="ml-1 size-6" />
            </span>
            <span>
              <span className="block font-display text-xl font-semibold leading-tight">Pilates Reformer</span>
              <span className="block text-sm text-cream/85">Watch our studio, 1:45</span>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
