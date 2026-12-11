import type { ReactNode } from "react";
import { toneBg, type Tone } from "./palette";

export function SectionHeading({
  label,
  tone = "brand",
  children,
}: {
  label: string;
  tone?: Tone;
  children: ReactNode;
}) {
  return (
    <div>
      <p className="label-mono text-muted-foreground">
        <span className={`mr-2 inline-block size-2.5 rounded-full align-middle ${toneBg[tone]}`} />
        {label}
      </p>
      <h2 className="mt-4 font-display text-4xl leading-[0.95] font-extrabold tracking-tight text-balance uppercase sm:text-6xl">
        {children}
      </h2>
    </div>
  );
}
