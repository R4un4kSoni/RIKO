import { useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/** Fades and lifts its content into place the first time it scrolls into view. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    gsap.registerPlugin(ScrollTrigger);
    const tween = gsap.fromTo(
      el,
      { y: 36, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        delay,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** Pulls its content slightly toward the pointer. Desktop pointers only. */
export function Magnetic({
  children,
  className,
  strength = 0.3,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !finePointer()) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      gsap.to(el, {
        x: (e.clientX - (r.left + r.width / 2)) * strength,
        y: (e.clientY - (r.top + r.height / 2)) * strength,
        duration: 0.4,
        ease: "power3.out",
      });
    };
    const leave = () => gsap.to(el, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.45)" });
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      gsap.killTweensOf(el);
    };
  }, [strength]);

  return (
    <span ref={ref} className={cn("inline-block", className)}>
      {children}
    </span>
  );
}

/** A soft ring that trails the pointer and grows over interactive elements. */
export function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ring = ringRef.current;
    if (!ring || prefersReducedMotion() || !finePointer()) return;
    const xTo = gsap.quickTo(ring, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(ring, "y", { duration: 0.35, ease: "power3.out" });
    let shown = false;

    const move = (e: PointerEvent) => {
      if (!shown) {
        shown = true;
        gsap.set(ring, { x: e.clientX, y: e.clientY });
        gsap.to(ring, { opacity: 1, duration: 0.3 });
      }
      xTo(e.clientX);
      yTo(e.clientY);
      const target = e.target instanceof Element ? e.target : null;
      const drag = target?.closest("[data-cursor='drag']");
      const active = target?.closest("a, button, [role='button']");
      gsap.to(ring, { scale: active ? 1.8 : 1, duration: 0.3, overwrite: "auto" });
      ring.dataset["mode"] = drag && !active ? "drag" : "default";
    };
    const hide = () => {
      shown = false;
      gsap.to(ring, { opacity: 0, duration: 0.2 });
    };

    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
      gsap.killTweensOf(ring);
    };
  }, []);

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="group pointer-events-none fixed top-0 left-0 z-[100] -mt-4 -ml-4 hidden size-8 rounded-full border border-foreground/40 opacity-0 md:block"
    >
      <span className="label-mono absolute top-full left-1/2 mt-2 hidden -translate-x-1/2 rounded-full bg-foreground px-2.5 py-1 text-background group-data-[mode=drag]:block">
        Drag
      </span>
    </div>
  );
}

/**
 * True while the pointer is near the top edge of the window. Stays true on touch
 * devices, which have no cursor to bring close.
 */
export function usePointerNearTop(enter = 120, leave = 200): boolean {
  const [near, setNear] = useState(true);

  useEffect(() => {
    if (!finePointer()) return;
    setNear(false);
    let timer = 0;
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      if (e.clientY <= enter) {
        window.clearTimeout(timer);
        timer = 0;
        setNear(true);
      } else if (e.clientY > leave && !timer) {
        timer = window.setTimeout(() => {
          timer = 0;
          setNear(false);
        }, 250);
      }
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      window.clearTimeout(timer);
    };
  }, [enter, leave]);

  return near;
}
