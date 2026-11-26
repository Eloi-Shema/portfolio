import TechIcon from "./TechIcon";

export default function ToolBadge({ tech }: { tech: string }) {
  return (
    <li className="flex items-center gap-2 border border-line py-1.5 pl-2 pr-3 text-sm">
      <TechIcon tech={tech} />
      {tech}
    </li>
  );
}
