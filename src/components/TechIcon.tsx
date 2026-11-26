import { createElement } from "react";
import { LuBox } from "react-icons/lu";
import { resolveIcon } from "@/data/projects";

/** Monochrome logo for a technology; falls back to a plain box. */
export default function TechIcon({ tech, size = 20 }: { tech: string; size?: number }) {
  return createElement(resolveIcon(tech) ?? LuBox, { size, "aria-hidden": true });
}
