import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  italicWord?: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({ eyebrow, title, italicWord, subtitle, align = "left", className }: SectionHeaderProps) {
  const parts = italicWord ? title.split(italicWord) : [title];
  return (
    <div className={cn(align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl", className)}>
      <p className="inline-flex items-center gap-2 font-mono text-[9px] font-semibold uppercase tracking-[.22em] text-accent sm:text-[10px]">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />{eyebrow}
      </p>
      <h2 className="mt-3 font-serif text-[34px] leading-[1.04] tracking-[-.045em] text-ink sm:text-[42px] lg:text-[48px]">
        {italicWord && parts.length === 2 ? <>{parts[0]}<span className="italic text-accent">{italicWord}</span>{parts[1]}</> : title}
      </h2>
      {subtitle ? <p className="mt-4 text-sm leading-7 text-ink-muted sm:text-base">{subtitle}</p> : null}
    </div>
  );
}
