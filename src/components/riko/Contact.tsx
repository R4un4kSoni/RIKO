import { ArrowUpRight } from "lucide-react";
import { studio } from "@/data/config";
import { socialLinks } from "@/data/social";
import { BrandIcon, RikoMark } from "./BrandIcons";
import { Magnetic, Reveal } from "./motion";
import { toneAt, toneBg, tones, type Tone } from "./palette";
import rikoImage from "../../../assets/Riko/riko.jpeg";

const socialHover: Record<Tone, string> = {
  brand: "hover:bg-brand hover:text-brand-foreground",
  sky: "hover:bg-sky hover:text-brand-foreground",
  rose: "hover:bg-rose hover:text-brand-foreground",
  sun: "hover:bg-sun hover:text-brand-foreground",
  moss: "hover:bg-moss hover:text-brand-foreground",
};

export function Contact() {
  return (
    <section id="contact" className="px-3 pt-24 pb-3 sm:px-6 sm:pt-32 sm:pb-6">
      <div className="mx-auto max-w-7xl rounded-[2.5rem] bg-foreground px-6 pt-16 pb-8 text-background sm:px-14 sm:pt-24">
        <Reveal>
          <p className="label-mono flex items-center gap-3">
            <span className="flex gap-1.5" aria-hidden="true">
              {tones.map((tone) => (
                <span key={tone} className={`size-2.5 rounded-full ${toneBg[tone]}`} />
              ))}
            </span>
            <span className="opacity-60">Contact</span>
          </p>
          <h2 className="mt-5 max-w-5xl font-display text-[clamp(2.5rem,8.5vw,7.5rem)] leading-[0.92] font-extrabold tracking-[-0.03em] text-balance uppercase">
            Have something in mind?
          </h2>
        </Reveal>

        <Reveal className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-end">
          <div className="aspect-[4/3] overflow-hidden rounded-[2rem] bg-background/10 sm:aspect-[16/9] lg:aspect-square">
            <img
              src={rikoImage}
              alt="RIKO illustration"
              loading="lazy"
              className="size-full object-cover"
            />
          </div>

          <div className="flex flex-col items-start gap-10">
            <Magnetic strength={0.25}>
              <a
                href={`mailto:${studio.contactEmail}`}
                className="group inline-flex items-center gap-4 rounded-full bg-brand py-5 pr-5 pl-8 font-display text-lg font-semibold tracking-tight text-brand-foreground transition-colors duration-300 hover:bg-background hover:text-foreground sm:text-2xl"
              >
                Contact Me
                <span className="grid size-11 place-items-center rounded-full bg-foreground text-background transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="size-5" />
                </span>
              </a>
            </Magnetic>

            <ul className="flex flex-wrap gap-2" aria-label="Social links">
              {socialLinks.map((link, i) => {
                const body = (
                  <>
                    <BrandIcon id={link.id} className="size-4.5" />
                    {link.label}
                  </>
                );
                const base =
                  "label-mono inline-flex items-center gap-2.5 rounded-full bg-background/10 px-5 py-3.5 transition-colors duration-300";
                return (
                  <li key={link.id}>
                    {link.url ? (
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className={`${base} ${socialHover[toneAt(i + 1)]}`}
                      >
                        {body}
                      </a>
                    ) : (
                      <span
                        aria-disabled="true"
                        title={`${link.label} link not added yet`}
                        className={`${base} cursor-not-allowed opacity-45`}
                      >
                        {body}
                        <span className="sr-only">(link not added yet)</span>
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>

        <footer className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-background/15 pt-6">
          <span className="flex items-center gap-2">
            <RikoMark className="size-5" />
            <span className="font-display text-sm font-bold">RIKO</span>
          </span>
          <span className="label-mono opacity-60">{studio.descriptor}</span>
          <a href="#top" className="label-mono opacity-60 transition-opacity hover:opacity-100">
            Back to top ↑
          </a>
        </footer>
      </div>
    </section>
  );
}
