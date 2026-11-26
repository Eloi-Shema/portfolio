import Image from "next/image";
import { PROJECTS } from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-6">
      <h2 className="crt-heading">Completed projects</h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {PROJECTS.map((p) =>
          p.comingSoon ? (
            <div
              key={p.id}
              className="crt-card flex flex-col"
              aria-label={`${p.name}, work in progress`}
            >
              <div className="relative aspect-video overflow-hidden border-b border-line">
                <Image
                  src={p.screenshot}
                  alt=""
                  fill
                  sizes="400px"
                  className="object-cover opacity-70"
                />
              </div>
              <div className="p-4">
                <h3 className="font-pixel text-3xl leading-none text-hot">
                  {p.name}
                </h3>
                <p className="mt-1 text-sm text-dim">{p.tagline}</p>
                <p className="mt-3 text-sm">{p.summary}</p>
              </div>
            </div>
          ) : (
            <ProjectCard key={p.id} project={p} />
          ),
        )}
      </div>
    </section>
  );
}
