"use client";

import Link from "next/link";
import {
  Zap,
  Sun,
  GitCompare,
  SlidersHorizontal,
  Check,
  ArrowRight,
  AlertCircle,
} from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Button } from "@/components/ui/button";
import { AUDIT_MODES, type AuditModeId } from "@/data/sampleAudits";

const MODE_ICONS: Record<AuditModeId, React.ElementType> = {
  electricity: Zap,
  solar: Sun,
  comparison: GitCompare,
  custom: SlidersHorizontal,
};

export function AuditSelectionSection() {
  return (
    <section id="audit-products" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="01 / FOUR CORE AUDIT PRODUCTS"
            title="Four dedicated audit workflows built for real documents."
            italicWord="four dedicated"
          />
          <p className="max-w-md text-sm leading-relaxed text-ink-muted">
            Each VeriScope product has its own checklist, sample batch, and
            discrepancy report. Choose a workflow below to inspect its dedicated
            page and run a simulated audit.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {(Object.keys(AUDIT_MODES) as AuditModeId[]).map((modeId) => {
            const item = AUDIT_MODES[modeId];
            const Icon = MODE_ICONS[modeId];
            const isHighlighted = modeId === "custom";

            return (
              <div
                key={modeId}
                className={
                  isHighlighted
                    ? "flex flex-col justify-between rounded-2xl border border-charcoal-border bg-charcoal p-7 text-cream shadow-xl sm:p-8"
                    : "flex flex-col justify-between rounded-2xl border border-border-warm bg-cream-elevated p-7 text-ink transition-colors hover:border-border-strong sm:p-8"
                }
              >
                <div>
                  {/* Card Top Header: Code + Large Icon */}
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span
                        className={
                          isHighlighted
                            ? "font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#F48B6C]"
                            : "font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-accent"
                        }
                      >
                        {item.code}
                      </span>
                      <h3 className="mt-2 font-serif text-3xl leading-tight">
                        {item.title}
                      </h3>
                    </div>

                    <span
                      className={
                        isHighlighted
                          ? "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-charcoal-border bg-charcoal-card text-[#F48B6C]"
                          : "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-border-warm bg-cream text-accent"
                      }
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                  </div>

                  {/* Simple One-Line Explanation */}
                  <p
                    className={
                      isHighlighted
                        ? "mt-3 text-base leading-relaxed text-cream/80"
                        : "mt-3 text-base leading-relaxed text-ink-muted"
                    }
                  >
                    {item.oneLiner}
                  </p>

                  {/* Key Checks Performed */}
                  <div
                    className={
                      isHighlighted
                        ? "mt-6 border-t border-charcoal-border pt-5"
                        : "mt-6 border-t border-border-warm pt-5"
                    }
                  >
                    <p
                      className={
                        isHighlighted
                          ? "font-mono text-[10px] uppercase tracking-[0.14em] text-cream/55"
                          : "font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle"
                      }
                    >
                      KEY CHECKS PERFORMED
                    </p>
                    <ul className="mt-3 space-y-2">
                      {item.keyChecks.map((check) => (
                        <li
                          key={check}
                          className="flex items-start gap-2.5 text-sm"
                        >
                          <Check
                            className={
                              isHighlighted
                                ? "mt-0.5 h-4 w-4 shrink-0 text-[#6EE7B7]"
                                : "mt-0.5 h-4 w-4 shrink-0 text-sage"
                            }
                          />
                          <span
                            className={
                              isHighlighted ? "text-cream/90" : "text-ink"
                            }
                          >
                            {check}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Example Result Callout */}
                  <div
                    className={
                      isHighlighted
                        ? "mt-6 rounded-xl border border-charcoal-border bg-charcoal-card p-4"
                        : "mt-6 rounded-xl border border-border-warm bg-cream p-4"
                    }
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={
                          isHighlighted
                            ? "inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F48B6C]"
                            : "inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-accent"
                        }
                      >
                        <AlertCircle className="h-3.5 w-3.5" />
                        {item.exampleResult.label}
                      </span>
                      <span
                        className={
                          isHighlighted
                            ? "font-mono text-xs font-semibold text-[#6EE7B7]"
                            : "font-mono text-xs font-semibold text-ink"
                        }
                      >
                        {item.exampleResult.value}
                      </span>
                    </div>
                    <p
                      className={
                        isHighlighted
                          ? "mt-1.5 text-xs text-cream/70"
                          : "mt-1.5 text-xs text-ink-muted"
                      }
                    >
                      {item.exampleResult.detail}
                    </p>
                  </div>
                </div>

                {/* Dedicated Explore / Start Audit Button */}
                <div className="mt-6 pt-2">
                  <Button
                    asChild
                    size="lg"
                    variant={isHighlighted ? "default" : "dark"}
                    className="w-full font-mono text-xs uppercase tracking-wider"
                  >
                    <Link href={item.slug}>
                      Explore &amp; Start {item.shortTitle} Audit
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
