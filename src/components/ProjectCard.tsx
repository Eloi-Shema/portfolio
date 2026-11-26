"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";

/** Image first, then title and a short description. A recording, if the project
 *  has one, plays inside the image area while the card is hovered or focused. */
export default function ProjectCard({ project }: { project: Project }) {
  const [active, setActive] = useState(false);
  const [playing, setPlaying] = useState(false);

  const start = () => {
    if (
      project.video &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setActive(true);
    }
  };
  const stop = () => {
    setActive(false);
    setPlaying(false);
  };

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="crt-card group flex flex-col"
      onMouseEnter={start}
      onMouseLeave={stop}
      onFocus={start}
      onBlur={stop}
    >
      <div className="relative aspect-video overflow-hidden border-b border-line">
        <Image
          src={project.screenshot}
          alt={`${project.name} preview`}
          fill
          sizes="(min-width: 1280px) 400px, (min-width: 768px) 45vw, 100vw"
          className="object-cover object-top"
        />
        {active && project.video && (
          <video
            src={project.video}
            autoPlay
            muted
            loop
            playsInline
            onPlaying={() => setPlaying(true)}
            className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-300 ${playing ? "opacity-100" : "opacity-0"}`}
          />
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-pixel text-3xl leading-none text-hot">
          {project.name}
        </h3>
        <p className="mt-1 text-sm text-dim">{project.tagline}</p>
        <p className="mt-3 text-sm">{project.summary}</p>
        <span className="mt-4 font-pixel text-xl text-hot group-hover:underline">
          View details
        </span>
      </div>
    </Link>
  );
}
