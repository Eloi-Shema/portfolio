"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import type { Shot } from "@/data/projects";

export default function ShotGallery({ shots }: { shots: Shot[] }) {
  const [active, setActive] = useState<Shot | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!active) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  if (shots.length === 0) return null;

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {shots.map((shot) => (
          <button
            key={shot.video ?? shot.src}
            type="button"
            onClick={() => setActive(shot)}
            aria-label={shot.label ?? `Open "${shot.alt}" in full quality`}
            className="crt-card relative block aspect-video text-left"
          >
            <Image src={shot.src} alt={shot.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover object-top" />
            {shot.video && (
              <span className="absolute inset-0 grid place-items-center bg-screen/50 font-pixel text-3xl text-hot">
                {shot.label ?? "Play"}
              </span>
            )}
          </button>
        ))}
      </div>

      {active &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={active.alt}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 bg-black/95 p-5"
            onClick={() => setActive(null)}
          >
            {active.video ? (
              <video
                src={active.video}
                controls
                autoPlay
                playsInline
                className="max-h-[78vh] max-w-[92vw] border border-line"
                onClick={(e) => e.stopPropagation()}
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={active.src} alt={active.alt} className="max-h-[78vh] max-w-[92vw] border border-line" />
            )}
            <div className="flex items-center gap-6 text-sm text-dim" onClick={(e) => e.stopPropagation()}>
              <a href={active.video ?? active.src} target="_blank" rel="noopener noreferrer" className="crt-link">
                Open original in a new tab
              </a>
              <button ref={closeRef} type="button" onClick={() => setActive(null)} className="crt-link">
                Close (Esc)
              </button>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
