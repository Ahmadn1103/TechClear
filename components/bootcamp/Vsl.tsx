"use client";

import { useEffect, useRef, useState } from "react";
import { preconnect } from "react-dom";
import { Play } from "lucide-react";

// Same source as /vsl: the Tech Clear PM + AI Flagship Program overview on YouTube.
const VIDEO_ID = "4zQtYfry7mo";
const VIDEO_TITLE = "Tech Clear PM + AI Flagship Program overview video";

// Click-to-load: only the small poster thumbnail is fetched up front (lazy). The
// heavy YouTube player loads when the visitor presses play, so the page is never
// blocked on embed JavaScript. Playback only ever starts from a user gesture.
export default function Vsl({ className = "" }: { className?: string }) {
  const [playing, setPlaying] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Warm up the YouTube connections on intent (hover, focus, touch) rather than at load.
  const warmUp = () => {
    preconnect("https://www.youtube.com", { crossOrigin: "anonymous" });
    preconnect("https://s.ytimg.com", { crossOrigin: "anonymous" });
  };

  // The poster button is replaced by the iframe, so hand keyboard focus to the player.
  useEffect(() => {
    if (playing) iframeRef.current?.focus();
  }, [playing]);

  return (
    <div
      className={`relative mx-auto aspect-[9/16] w-full max-w-[320px] overflow-hidden border border-white/20 bg-black ${className}`}
    >
      {playing ? (
        <iframe
          ref={iframeRef}
          src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&playsinline=1&rel=0&modestbranding=1&cc_load_policy=1`}
          title={VIDEO_TITLE}
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          onPointerEnter={warmUp}
          onFocus={warmUp}
          onTouchStart={warmUp}
          aria-label={`Play video: ${VIDEO_TITLE}`}
          className="group absolute inset-0 block h-full w-full cursor-pointer p-0 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover opacity-80"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30"
          />
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#211FFC] text-white ring-1 ring-white/60 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:scale-110"
          >
            <Play className="ml-1 h-8 w-8 fill-current" />
          </span>
          <span className="absolute inset-x-0 bottom-0 p-4 text-center text-xs font-bold uppercase tracking-[0.15em] text-white">
            Watch the overview
          </span>
        </button>
      )}
    </div>
  );
}
