import type { ArtVariant } from "@/data/projects";
import { cn } from "@/lib/utils";

/**
 * Generated artwork for a project. Draws in the current text colour plus the
 * `--art-accent` colour, so each collection can tint it.
 */
export function ProjectArt({ variant, className }: { variant: ArtVariant; className?: string }) {
  const accent = "var(--art-accent, var(--color-brand))";
  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      className={cn("size-full", className)}
      aria-hidden="true"
    >
      {variant === "orbit" && (
        <g fill="none" stroke="currentColor">
          {[130, 100, 70, 40].map((r, i) => (
            <circle key={r} cx="200" cy="150" r={r} strokeWidth="1" opacity={0.25 + i * 0.2} />
          ))}
          <circle cx="200" cy="150" r="22" fill="currentColor" stroke="none" />
          <circle cx="292" cy="58" r="16" fill={accent} stroke="none" />
          <circle cx="100" cy="150" r="5" fill="currentColor" stroke="none" />
          <line x1="0" y1="150" x2="400" y2="150" strokeWidth="0.5" opacity="0.3" />
        </g>
      )}
      {variant === "waves" && (
        <g fill="none" stroke="currentColor" strokeLinecap="round">
          {Array.from({ length: 9 }, (_, i) => {
            const y = 60 + i * 23;
            const a = 10 + i * 4;
            return (
              <path
                key={i}
                d={`M -10 ${y} C 70 ${y - a}, 130 ${y + a}, 200 ${y} S 330 ${y - a}, 410 ${y}`}
                strokeWidth={i === 4 ? 5 : 1.2}
                stroke={i === 4 ? accent : "currentColor"}
                opacity={i === 4 ? 1 : 0.2 + i * 0.08}
              />
            );
          })}
        </g>
      )}
      {variant === "grid" && (
        <g>
          {Array.from({ length: 8 }, (_, row) =>
            Array.from({ length: 11 }, (_, col) => {
              const dist = Math.hypot(col - 6.5, row - 3);
              return (
                <circle
                  key={`${row}-${col}`}
                  cx={40 + col * 32}
                  cy={38 + row * 32}
                  r={Math.max(1.5, 11 - dist * 2.4)}
                  fill={dist < 1.2 ? accent : "currentColor"}
                  opacity={dist < 1.2 ? 1 : 0.85}
                />
              );
            }),
          )}
        </g>
      )}
      {variant === "stack" && (
        <g>
          <rect x="70" y="60" width="170" height="170" rx="36" fill="currentColor" opacity="0.18" transform="rotate(-10 155 145)" />
          <rect x="120" y="70" width="170" height="170" rx="36" fill="currentColor" opacity="0.45" transform="rotate(4 205 155)" />
          <rect x="165" y="55" width="170" height="170" rx="36" fill={accent} transform="rotate(14 250 140)" />
          <circle cx="250" cy="140" r="26" fill="none" stroke="currentColor" strokeWidth="2" />
        </g>
      )}
    </svg>
  );
}

/** A small identity symbol for the logo collection. */
export function ProjectSymbol({ variant, className }: { variant: ArtVariant; className?: string }) {
  const accent = "var(--art-accent, var(--color-brand))";
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      {variant === "orbit" && (
        <>
          <circle cx="24" cy="24" r="14" fill="none" stroke="currentColor" strokeWidth="3" />
          <circle cx="35" cy="12" r="5" fill={accent} />
        </>
      )}
      {variant === "waves" && (
        <g fill="none" strokeLinecap="round" strokeWidth="3.5">
          <path d="M8 16 C 16 8, 22 24, 40 14" stroke="currentColor" />
          <path d="M8 26 C 16 18, 24 34, 40 24" stroke={accent} />
          <path d="M8 36 C 16 28, 26 44, 40 34" stroke="currentColor" />
        </g>
      )}
      {variant === "grid" && (
        <g fill="currentColor">
          {[12, 24, 36].map((y) =>
            [12, 24, 36].map((x) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r={x === 24 && y === 24 ? 6 : 3} fill={x === 24 && y === 24 ? accent : "currentColor"} />
            )),
          )}
        </g>
      )}
      {variant === "stack" && (
        <>
          <rect x="8" y="14" width="22" height="22" rx="6" fill="currentColor" opacity="0.35" transform="rotate(-10 19 25)" />
          <rect x="18" y="12" width="22" height="22" rx="6" fill={accent} transform="rotate(10 29 23)" />
        </>
      )}
    </svg>
  );
}
