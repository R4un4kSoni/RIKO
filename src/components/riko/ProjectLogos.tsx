import type { CSSProperties } from "react";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";
import { ProjectSymbol } from "./ProjectArt";
import { Reveal } from "./motion";
import { projectTone, toneTint, toneVar } from "./palette";
import { SectionHeading } from "./SectionHeading";

const shapes = ["rounded-full", "rounded-[34%]", "rounded-[42%_58%_46%_54%]", "rounded-[28%]"];

export function ProjectLogos({ onSelect }: { onSelect: (id: string) => void }) {
  return (
    <section id="experiments" className="px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading label="Identities" tone="sun">Selected Experiments</SectionHeading>
        </Reveal>

        <ul className="mt-14 flex flex-wrap gap-x-6 gap-y-10 sm:gap-x-10">
          {projects.map((project, i) => (
            <li key={project.id}>
              <Reveal delay={i * 0.08}>
                <button
                  type="button"
                  onClick={() => onSelect(project.id)}
                  aria-label={`Show ${project.name}`}
                  className="group flex flex-col items-center gap-4 outline-hidden"
                  style={
                    {
                      "--art-accent": toneVar(projectTone(project.id)),
                    } as CSSProperties
                  }
                >
                  <span
                    className={cn(
                      "grid size-28 place-items-center transition-all duration-700 ease-out group-hover:-translate-y-2 group-hover:rotate-6 group-focus-visible:ring-2 group-focus-visible:ring-ring sm:size-36",
                      shapes[i % shapes.length],
                      toneTint[projectTone(project.id)],
                    )}
                  >
                    {project.logo ? (
                      <img
                        src={project.logo}
                        alt=""
                        loading="lazy"
                        draggable={false}
                        className="size-full object-contain p-4 transition-transform duration-700 ease-out group-hover:scale-110 group-hover:-rotate-6 sm:p-5"
                      />
                    ) : (
                      <ProjectSymbol
                        variant={project.art}
                        className="size-14 transition-transform duration-700 ease-out group-hover:scale-110 group-hover:-rotate-12 sm:size-16"
                      />
                    )}
                  </span>
                  <span className="label-mono text-muted-foreground transition-all duration-500 group-hover:text-foreground md:translate-y-1 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-visible:translate-y-0 md:group-focus-visible:opacity-100">
                    {project.name}
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
