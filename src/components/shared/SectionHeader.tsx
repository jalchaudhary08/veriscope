import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  italicWord?: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  italicWord,
  subtitle,
  align = "left",
  className,
}: SectionHeaderProps) {
  const parts = italicWord ? title.split(italicWord) : [title];

  return (
    <div
      className={cn(
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
        className
      )}
    >
      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
        {eyebrow}
      </p>
      <h2 className="mt-2.5 font-serif text-3xl leading-[1.08] tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
        {italicWord && parts.length === 2 ? (
          <>
            {parts[0]}
            <span className="italic text-accent">{italicWord}</span>
            {parts[1]}
          </>
        ) : (
          title
        )}
      </h2>
      {subtitle ? (
        <p className="mt-3.5 text-sm leading-relaxed text-ink-muted sm:text-base">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
