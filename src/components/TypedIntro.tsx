"use client";

import { useEffect, useRef, useState } from "react";
import { useScreenOn } from "./ScreenContext";

const NAME = "Eloi Shema";
const BRIEF =
  "Full-stack developer in Kigali, Rwanda. I build nice looking, performant and reliable web apps, from the database to the last pixel.";
const TOTAL = NAME.length + BRIEF.length;

let introPlayed = false;

function Cursor({
  variant,
  blink,
}: {
  variant: "line" | "block";
  blink: boolean;
}) {
  const shape =
    variant === "line"
      ? "ml-[0.08em] h-[0.78em] w-[0.06em] align-[-0.04em]"
      : "ml-1 h-[1.05em] w-[0.55em] align-[-0.12em]";
  return (
    <span
      className={`inline-block bg-ink ${shape} ${blink ? "animate-blink" : ""}`}
    />
  );
}

export default function TypedIntro() {
  const on = useScreenOn();
  const onAtMount = useRef(on);
  const [n, setN] = useState(() => (introPlayed ? TOTAL : 0));

  useEffect(() => {
    if (!on || introPlayed) return;
    let timer: ReturnType<typeof setTimeout>;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timer = setTimeout(() => {
        introPlayed = true;
        setN(TOTAL);
      }, 0);
      return () => clearTimeout(timer);
    }
    let i = 0;
    const step = () => {
      i += 1;
      setN(i);
      if (i >= TOTAL) return;
      const base = i === NAME.length ? 500 : i < NAME.length ? 100 : 26;
      timer = setTimeout(step, base + Math.random() * 35);
    };
    // let the screen finish expanding first, unless it was already on
    timer = setTimeout(step, onAtMount.current ? 300 : 1100);
    return () => {
      clearTimeout(timer);
      if (i > 0) introPlayed = true; // typing started: never replay this session
    };
  }, [on]);

  const done = n >= TOTAL;
  const typedName = NAME.slice(0, Math.min(n, NAME.length));
  const typedBrief = BRIEF.slice(0, Math.max(0, n - NAME.length));

  return (
    <>
      <h1 className="font-pixel text-[clamp(56px,10vw,128px)] leading-[0.92] text-hot">
        <span className="sr-only">{NAME}</span>
        <span aria-hidden="true" className="relative block">
          <span className="invisible">{NAME}</span>
          <span className="absolute inset-0">
            {typedName}
            {n <= NAME.length && <Cursor variant="line" blink={false} />}
          </span>
        </span>
      </h1>
      <p className="mt-4 max-w-[62ch] text-lg">
        <span className="sr-only">{BRIEF}</span>
        <span aria-hidden="true" className="relative block">
          <span className="invisible">{BRIEF}</span>
          <span className="absolute inset-0">
            {typedBrief}
            {n > NAME.length && <Cursor variant="block" blink={done} />}
          </span>
        </span>
      </p>
    </>
  );
}
