import { useEffect, useRef, type CSSProperties } from "react";
import { ArrowDownRight } from "lucide-react";
import { categories, type ProjectCategory } from "@/data/projects";
import { studio } from "@/data/config";
import { HeroArtwork } from "./HeroArtwork";
import { toneAt, toneBg } from "./palette";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

function CategorySymbol({ id }: { id: ProjectCategory }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className="size-7 transition-transform duration-700 ease-out group-hover:rotate-90"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      {id === "Identity" && (
        <>
          <circle cx="16" cy="16" r="11" />
          <circle cx="16" cy="16" r="3.5" className="fill-brand stroke-none" />
        </>
      )}
      {id === "Motion" && (
        <>
          <path d="M4 20 C 9 6, 14 26, 19 12 S 26 18, 28 10" strokeLinecap="round" />
          <circle cx="28" cy="10" r="2.5" className="fill-sky stroke-none" />
        </>
      )}
      {id === "Art" && (
        <>
          <rect x="6" y="6" width="14" height="14" rx="3" />
          <rect x="12" y="12" width="14" height="14" rx="7" className="fill-rose stroke-none" />
        </>
      )}
    </svg>
  );
}

export function Hero({ onCategory }: { onCategory: (category: ProjectCategory) => void }) {
  const ref = useRef<HTMLElement>(null);

  // Layered parallax: the pointer position is written to CSS variables the layers read.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let frame = 0;
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    const tick = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      el.style.setProperty("--mx", x.toFixed(4));
      el.style.setProperty("--my", y.toFixed(4));
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-svh flex-col overflow-hidden px-5 pt-24 pb-6 sm:px-8 sm:pt-28"
    >
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <span className="blob-morph absolute top-[12%] -left-24 size-80 bg-sky/25 blur-3xl sm:size-[28rem]" />
        <span className="blob-morph absolute top-[30%] -right-24 size-80 bg-rose/25 blur-3xl sm:size-[26rem]" />
        <span className="blob-morph absolute bottom-[8%] left-[35%] size-72 bg-sun/30 blur-3xl sm:size-96" />
      </div>

      <div className="rise-in mx-auto flex w-full max-w-6xl items-start justify-between gap-6" style={delay(500)}>
        <p className="label-mono text-muted-foreground">
          <span className="mr-2 inline-block size-1.5 rounded-full bg-brand align-middle" />
          {studio.descriptor}
        </p>
        <p className="label-mono hidden text-right text-muted-foreground sm:block">
          Founded by {studio.founderHandle}
        </p>
      </div>

      <div className="relative grid min-h-[20rem] flex-1 place-items-center">
        <h1
          className="relative z-10 flex font-display text-[29vw] leading-[0.8] font-extrabold tracking-[-0.04em] select-none xl:text-[24rem]"
          style={{
            transform: "translate3d(calc(var(--mx, 0) * -16px), calc(var(--my, 0) * -10px), 0)",
          }}
          aria-label="RIKO"
        >
          {["R", "I", "K", "O"].map((letter, i) => (
            <span key={letter} className="overflow-hidden pb-[0.04em]" aria-hidden="true">
              <span className="letter-in block" style={delay(150 + i * 90)}>
                {letter}
              </span>
            </span>
          ))}
        </h1>

        <div
          className="rise-in pointer-events-none absolute -mt-[9vw] w-[min(72vw,52rem)] xl:-mt-28"
          style={{
            ...delay(700),
            translate: "calc(var(--mx, 0) * 26px) calc(var(--my, 0) * 18px)",
          }}
        >
          <HeroArtwork />
        </div>
      </div>

      <ul className="rise-in mx-auto grid w-full max-w-6xl gap-x-8 md:grid-cols-3" style={delay(950)}>
        {categories.map((category, i) => (
          <li key={category.id}>
            <button
              type="button"
              onClick={() => onCategory(category.id)}
              className="group grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 border-t border-foreground/15 py-4 text-left transition-colors duration-500 hover:border-foreground md:py-5"
            >
              <CategorySymbol id={category.id} />
              <span className="min-w-0">
                <span className="flex items-baseline gap-3">
                  <span className={`size-2 shrink-0 rounded-full ${toneBg[toneAt(i)]}`} />
                  <span className="label-mono text-muted-foreground">0{i + 1}</span>
                  <span className="font-display text-base font-semibold tracking-tight uppercase transition-transform duration-500 group-hover:translate-x-1 sm:text-lg">
                    {category.id}
                  </span>
                </span>
                <span className="mt-1 block truncate text-sm text-muted-foreground">
                  {category.blurb}
                </span>
              </span>
              <ArrowDownRight className="size-5 shrink-0 text-muted-foreground transition-all duration-500 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-brand" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
