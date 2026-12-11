import { useEffect, useState } from "react";
import { Moon, Plus, Sun } from "lucide-react";
import { RikoMark } from "./BrandIcons";
import { cn } from "@/lib/utils";
import { Magnetic, usePointerNearTop } from "./motion";

const THEME_KEY = "riko-theme";

function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(THEME_KEY) === "dark";
    setDark(saved);
    document.documentElement.classList.toggle("dark", saved);
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    window.localStorage.setItem(THEME_KEY, next ? "dark" : "light");
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      className="grid size-10 shrink-0 place-items-center rounded-full text-foreground transition-colors hover:bg-foreground/8"
    >
      {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  );
}

export function Navigation() {
  // Small pill by default; grows into the full bar when the cursor comes close
  // or a link inside it has keyboard focus.
  const near = usePointerNearTop();
  const [focused, setFocused] = useState(false);
  const open = near || focused;
  const reveal = cn(
    "transition-opacity duration-500 ease-out",
    open ? "opacity-100 delay-150" : "pointer-events-none opacity-0",
  );

  return (
    <header className="rise-in fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
      <nav
        aria-label="Main"
        data-state={open ? "open" : "compact"}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={cn(
          "mx-auto grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 overflow-hidden rounded-full bg-background/70 py-2 pr-2 pl-5 backdrop-blur-md transition-[max-width] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] md:grid-cols-[1fr_auto_1fr]",
          open ? "max-w-6xl" : "max-w-[8.25rem]",
        )}
      >
        <a href="#top" className="flex h-11 items-center gap-2" aria-label="RIKO, back to top">
          <RikoMark className="size-6 shrink-0" />
          <span className="font-display text-sm font-bold tracking-tight">RIKO</span>
        </a>

        <div className={cn("hidden items-center gap-1 md:flex", reveal)}>
          <a
            href="#contact"
            className="label-mono flex items-center gap-1.5 rounded-full px-4 py-2.5 transition-colors hover:bg-foreground/8"
          >
            <Plus className="size-3 text-brand" strokeWidth={3} />
            Inquire
          </a>
          <a
            href="#work"
            className="label-mono rounded-full px-4 py-2.5 transition-colors hover:bg-foreground/8"
          >
            Explore Work
          </a>
        </div>

        <div className={cn("flex items-center justify-end gap-1", reveal)}>
          <ThemeToggle />
          <Magnetic strength={0.2}>
            <a
              href="#contact"
              className="label-mono block rounded-full bg-foreground px-4 py-3 whitespace-nowrap text-background transition-colors hover:bg-brand hover:text-brand-foreground sm:px-5"
            >
              Drop Us a Line
            </a>
          </Magnetic>
        </div>
      </nav>
    </header>
  );
}
