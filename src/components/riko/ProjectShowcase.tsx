import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import {
  collections,
  projects,
  stackOffset,
  type CollectionId,
  type Project,
} from "@/data/projects";
import { projectTone, toneBg, toneTint, toneVar } from "./palette";
import { cn } from "@/lib/utils";
import { BrandIcon } from "./BrandIcons";
import { ProjectArt } from "./ProjectArt";
import { Reveal } from "./motion";

export interface FocusRequest {
  id: string;
  nonce: number;
}

const DRAG_DISTANCE = 300;

function cardStyle(d: number, count: number): CSSProperties {
  // Leaving the front: slide off to the left and fade.
  if (d < 0) {
    const t = Math.min(1, -d * 2);
    return {
      transform: `translate3d(${-t * 75}%, ${t * 3}%, 0) rotateZ(${-t * 9}deg)`,
      opacity: 1 - t,
      zIndex: 100,
    };
  }
  // Waiting behind the front card, fanned out to the right.
  const last = count - 1;
  const fade = d > last ? Math.max(0, 1 - (d - last) * 2) : 1;
  const depth = Math.min(d, 4);
  return {
    transform: `translate3d(${depth * 15}%, ${-depth * 3}%, ${-depth * 150}px) rotateY(${-depth * 9}deg) rotateZ(${depth * 4.5}deg)`,
    opacity: d > 3.5 ? 0 : fade,
    zIndex: Math.round(90 - d * 10),
  };
}

function ProjectCard({ project, index, count }: { project: Project; index: number; count: number }) {
  const founder = project.collection === "founder";
  return (
    <article
      className={cn(
        "flex size-full flex-col overflow-hidden rounded-[2rem] shadow-float",
        founder ? "bg-foreground text-background" : "bg-card text-card-foreground",
      )}
      style={{ "--art-accent": toneVar(projectTone(project.id)) } as CSSProperties}
    >
      <div
        className={cn(
          "relative min-h-0 flex-1 overflow-hidden",
          founder ? "bg-background/8" : toneTint[projectTone(project.id)],
        )}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.name} preview`}
            loading="lazy"
            draggable={false}
            className="size-full object-cover"
          />
        ) : (
          <ProjectArt variant={project.art} />
        )}
        <div className="absolute inset-x-5 top-5 flex items-center justify-between">
          <span className="label-mono">
            {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </span>
          {project.sample && (
            <span
              className={cn(
                "label-mono rounded-full px-3 py-1 text-brand-foreground",
                toneBg[projectTone(project.id)],
              )}
            >
              Sample
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-4 p-6 sm:p-7">
        <div>
          <p className="label-mono opacity-60">
            {project.category} · {project.status}
          </p>
          <h3
            className={cn(
              "mt-2 text-2xl leading-tight sm:text-3xl",
              founder ? "font-mono font-medium tracking-tight" : "font-display font-bold tracking-tight",
            )}
          >
            {project.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed opacity-70">{project.description}</p>
        </div>

        <ul className="flex flex-wrap gap-1.5" aria-label="Technology stack">
          {project.stack.map((item) => (
            <li
              key={item}
              className={cn(
                "label-mono rounded-full px-3 py-1",
                founder ? "bg-background/10" : "bg-foreground/6",
              )}
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="flex min-h-10 flex-wrap items-center gap-2">
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className={cn(
                "label-mono inline-flex items-center gap-2 rounded-full px-4 py-2.5 transition-opacity hover:opacity-80",
                founder ? "bg-background text-foreground" : "bg-foreground text-background",
              )}
            >
              View project <ArrowUpRight className="size-3.5" />
            </a>
          )}
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              className="label-mono inline-flex items-center gap-2 rounded-full px-4 py-2.5 transition-opacity hover:opacity-70"
            >
              <BrandIcon id="github" className="size-4" /> Repository
            </a>
          )}
          {!project.url && !project.repo && (
            <span className="label-mono opacity-50">Links not added yet</span>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProjectShowcase({ request }: { request: FocusRequest | null }) {
  const [collection, setCollection] = useState<CollectionId>("riko");
  const items = useMemo(() => projects.filter((p) => p.collection === collection), [collection]);
  const count = items.length;

  const [pos, setPos] = useState(0);
  const posRef = useRef(0);
  const targetRef = useRef(0);
  const frameRef = useRef(0);
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    id: number;
    startX: number;
    startPos: number;
    moved: boolean;
    lastX: number;
    lastT: number;
    velocity: number;
  } | null>(null);
  const suppressClick = useRef(false);

  const stop = useCallback(() => {
    cancelAnimationFrame(frameRef.current);
    frameRef.current = 0;
  }, []);

  const animate = useCallback(() => {
    if (frameRef.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tick = () => {
      const diff = targetRef.current - posRef.current;
      if (reduce || Math.abs(diff) < 0.002) {
        posRef.current = targetRef.current;
        setPos(posRef.current);
        frameRef.current = 0;
        return;
      }
      posRef.current += diff * 0.13;
      setPos(posRef.current);
      frameRef.current = requestAnimationFrame(tick);
    };
    frameRef.current = requestAnimationFrame(tick);
  }, []);

  const step = useCallback(
    (direction: 1 | -1) => {
      targetRef.current = Math.round(targetRef.current) + direction;
      animate();
    },
    [animate],
  );

  const jump = useCallback(
    (index: number) => {
      stop();
      posRef.current = index;
      targetRef.current = index;
      setPos(index);
    },
    [stop],
  );

  useEffect(() => stop, [stop]);

  // Hero categories and the logo collection ask for a specific project.
  useEffect(() => {
    if (!request) return;
    const project = projects.find((p) => p.id === request.id);
    if (!project) return;
    const index = projects.filter((p) => p.collection === project.collection).indexOf(project);
    setCollection(project.collection);
    jump(Math.max(0, index));
    sectionRef.current?.scrollIntoView({ block: "start" });
  }, [request, jump]);

  // Horizontal trackpad swipes and shift+wheel move through the stack.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    let acc = 0;
    let last = 0;
    const onWheel = (e: WheelEvent) => {
      const dx = e.shiftKey && e.deltaX === 0 ? e.deltaY : e.deltaX;
      if (Math.abs(dx) <= Math.abs(e.shiftKey ? 0 : e.deltaY)) return;
      e.preventDefault();
      acc += dx;
      const now = performance.now();
      if (Math.abs(acc) > 60 && now - last > 450) {
        step(acc > 0 ? 1 : -1);
        acc = 0;
        last = now;
      }
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, [step]);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    dragRef.current = {
      id: e.pointerId,
      startX: e.clientX,
      startPos: posRef.current,
      moved: false,
      lastX: e.clientX,
      lastT: performance.now(),
      velocity: 0,
    };
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== e.pointerId) return;
    const dx = e.clientX - drag.startX;
    if (!drag.moved) {
      if (Math.abs(dx) < 8) return;
      drag.moved = true;
      stop();
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    const now = performance.now();
    drag.velocity = (e.clientX - drag.lastX) / Math.max(1, now - drag.lastT);
    drag.lastX = e.clientX;
    drag.lastT = now;
    posRef.current = drag.startPos - dx / DRAG_DISTANCE;
    targetRef.current = posRef.current;
    setPos(posRef.current);
  };

  const onPointerEnd = (e: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== e.pointerId) return;
    dragRef.current = null;
    if (!drag.moved) return;
    suppressClick.current = true;
    window.setTimeout(() => (suppressClick.current = false), 0);
    // Momentum: a quick flick carries to the next card, limited to one card per gesture.
    const origin = Math.round(drag.startPos);
    const thrown = Math.round(posRef.current - drag.velocity * 0.35);
    targetRef.current = Math.max(origin - 1, Math.min(origin + 1, thrown));
    animate();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    }
  };

  const activeIndex = count > 0 ? ((Math.round(pos) % count) + count) % count : 0;
  const active = items[activeIndex];
  const meta = collections[collection];
  const founder = collection === "founder";

  return (
    <section ref={sectionRef} id="work" className="overflow-hidden px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label-mono text-muted-foreground">
              <span
                className={cn(
                  "mr-2 inline-block size-1.5 rounded-full align-middle transition-colors duration-500",
                  founder ? "bg-moss" : "bg-brand",
                )}
              />
              Selected work
            </p>
            <h2
              className={cn(
                "mt-4 text-4xl leading-none tracking-tight uppercase sm:text-6xl",
                founder ? "font-mono font-medium" : "font-display font-extrabold",
              )}
            >
              {meta.title}
            </h2>
            <p className="mt-4 max-w-md text-muted-foreground">{meta.note}</p>
          </div>

          <div
            role="tablist"
            aria-label="Project collection"
            className="flex w-fit gap-1 rounded-full bg-sand p-1"
          >
            {(Object.keys(collections) as CollectionId[]).map((id) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={collection === id}
                onClick={() => {
                  setCollection(id);
                  jump(0);
                }}
                className={cn(
                  "label-mono rounded-full px-5 py-3 transition-colors duration-300",
                  collection === id
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {collections[id].short}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div
            ref={stageRef}
            role="group"
            aria-roledescription="carousel"
            aria-label={`${meta.title}. Use the left and right arrow keys to move between projects.`}
            tabIndex={0}
            data-cursor="drag"
            onKeyDown={onKeyDown}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerEnd}
            onPointerCancel={onPointerEnd}
            onClickCapture={(e) => {
              if (suppressClick.current) {
                e.preventDefault();
                e.stopPropagation();
              }
            }}
            className="relative mx-auto mt-14 aspect-[4/5.4] w-[min(76vw,27rem)] cursor-grab touch-pan-y rounded-[2rem] outline-hidden select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-8 focus-visible:ring-offset-background active:cursor-grabbing sm:mt-20 md:-translate-x-[6%]"
            style={{ perspective: "1600px" }}
          >
            {count === 0 && (
              <div className="grid size-full place-items-center rounded-[2rem] bg-sand p-8 text-center">
                <p className="label-mono text-muted-foreground">No projects in this collection yet</p>
              </div>
            )}
            {items.map((project, i) => {
              const d = stackOffset(i, pos, count);
              const front = Math.abs(d) < 0.3;
              return (
                <div
                  key={project.id}
                  data-testid={`card-${project.id}`}
                  data-front={front}
                  aria-hidden={!front}
                  inert={!front}
                  className={cn("absolute inset-0 will-change-transform", !front && "pointer-events-none")}
                  style={cardStyle(d, count)}
                >
                  <ProjectCard project={project} index={i} count={count} />
                  <div
                    className="pointer-events-none absolute inset-0 rounded-[2rem] bg-background"
                    style={{ opacity: Math.min(0.4, Math.max(0, d) * 0.25) }}
                  />
                </div>
              );
            })}
          </div>

          <div className="mx-auto mt-10 flex max-w-xl items-center justify-between gap-6">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous project"
                className="grid size-12 place-items-center rounded-full bg-sand transition-colors hover:bg-foreground hover:text-background"
              >
                <ArrowLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next project"
                className="grid size-12 place-items-center rounded-full bg-sand transition-colors hover:bg-foreground hover:text-background"
              >
                <ArrowRight className="size-4" />
              </button>
            </div>
            <p className="label-mono min-w-0 truncate text-muted-foreground" aria-live="polite">
              {active
                ? `${String(activeIndex + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")} — ${active.name}`
                : ""}
            </p>
            <p className="label-mono hidden text-muted-foreground sm:block">Drag · Swipe · ← →</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
