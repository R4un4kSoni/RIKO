import { about } from "@/data/config";
import { Reveal } from "./motion";
import { toneAt, toneBg } from "./palette";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" className="px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl rounded-[2.5rem] bg-sky/15 px-6 py-14 sm:px-14 sm:py-20">
        <Reveal>
          <SectionHeading label="The studio" tone="sky">A little about RIKO.</SectionHeading>
        </Reveal>
        <Reveal>
          <p className="mt-12 max-w-4xl text-2xl leading-snug font-medium tracking-tight text-balance sm:text-4xl">
            {about.intro}
          </p>
        </Reveal>
        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {about.blocks.map((block, i) => (
            <Reveal key={block.label} delay={i * 0.1}>
              <span className={`mb-5 block h-1.5 w-12 rounded-full ${toneBg[toneAt(i + 1)]}`} />
              <p className="label-mono text-muted-foreground">
                0{i + 1} — {block.label}
              </p>
              {"items" in block ? (
                <ul className="mt-4 space-y-1.5 text-lg">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-lg leading-relaxed">{block.text}</p>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
