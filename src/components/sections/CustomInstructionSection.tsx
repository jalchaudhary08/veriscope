"use client";

import { useEffect, useState } from "react";
import { Sparkles, Plus, Check } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { AUDIT_MODES, type AuditModeId } from "@/data/sampleAudits";

interface CustomInstructionSectionProps {
  selectedMode: AuditModeId;
}

export function CustomInstructionSection({
  selectedMode,
}: CustomInstructionSectionProps) {
  const mode = AUDIT_MODES[selectedMode];
  const [instruction, setInstruction] = useState(mode.defaultInstruction);
  const [appliedPreset, setAppliedPreset] = useState<string | null>(null);

  useEffect(() => {
    setInstruction(AUDIT_MODES[selectedMode].defaultInstruction);
    setAppliedPreset(null);
  }, [selectedMode]);

  const handleAppendRule = (label: string, rule: string) => {
    setInstruction((prev) => {
      if (prev.includes(rule)) return prev;
      return `${prev.trim()}\n- ${rule}`;
    });
    setAppliedPreset(label);
    setTimeout(() => setAppliedPreset(null), 1400);
  };

  const ruleCount = instruction
    .split(/\n|;/)
    .map((s) => s.trim())
    .filter(Boolean).length;

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-border-warm bg-cream-elevated p-6 sm:p-7">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
              CUSTOM AUDIT INSTRUCTION PREVIEW
            </p>
            <h3 className="mt-1 font-serif text-2xl text-ink">
              Plain-English Audit Rules
            </h3>
          </div>
          <Badge variant="dark">{ruleCount} Active Rules</Badge>
        </div>

        <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
          Describe exactly what to verify, compare, or flag across your PDFs.
          Click any preset chip below to append a structured check.
        </p>

        <div className="mt-4">
          <label
            htmlFor="custom-audit-instructions"
            className="sr-only"
          >
            Custom audit instructions
          </label>
          <Textarea
            id="custom-audit-instructions"
            value={instruction}
            onChange={(e) => setInstruction(e.target.value)}
            rows={5}
            className="font-sans text-sm"
            placeholder="Describe what discrepancies, missing fields, or calculation rules to audit..."
          />
        </div>

        {/* Preset Rule Chips */}
        <div className="mt-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
            APPEND SAMPLE RULE PRESETS
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {mode.rulePresets.map((preset) => {
              const justAdded = appliedPreset === preset.label;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => handleAppendRule(preset.label, preset.rule)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border-warm bg-cream px-3 py-1.5 font-mono text-[11px] text-ink transition-colors hover:border-accent hover:text-accent cursor-pointer"
                >
                  {justAdded ? (
                    <Check className="h-3 w-3 text-sage" />
                  ) : (
                    <Plus className="h-3 w-3 text-accent" />
                  )}
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Dark Parsed Rule Preview */}
      <div className="mt-6 rounded-xl border border-charcoal-border bg-charcoal p-4 text-cream">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F48B6C]">
            <Sparkles className="h-3 w-3" />
            COMPILED CHECKLIST PREVIEW
          </span>
          <span className="font-mono text-[10px] text-cream/55">
            {mode.shortTitle}
          </span>
        </div>
        <p className="mt-2 font-mono text-[11px] leading-relaxed text-cream/80">
          {`{ mode: "${mode.id}", citation_required: true, math_tolerance: "$0.01", active_clauses: ${ruleCount} }`}
        </p>
      </div>
    </div>
  );
}
