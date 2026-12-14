"use client";

import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export interface SelectedPlanInfo {
  name: string;
  price: string;
  cadence: string;
  summary: string;
  features: string[];
}

interface PlanPreviewDialogProps {
  plan: SelectedPlanInfo | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PlanPreviewDialog({
  plan,
  open,
  onOpenChange,
}: PlanPreviewDialogProps) {
  if (!plan) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <div className="mb-2">
            <Badge variant="accent">Phase 1 Frontend Preview</Badge>
          </div>
          <DialogTitle>
            {plan.name} — {plan.price}
            <span className="ml-1.5 font-sans text-sm font-normal text-ink-muted">
              {plan.cadence}
            </span>
          </DialogTitle>
          <DialogDescription>{plan.summary}</DialogDescription>
        </DialogHeader>

        <div className="mt-4 rounded-xl border border-border-warm bg-cream p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
            Included in this tier
          </p>
          <ul className="mt-3 space-y-2">
            {plan.features.map((feat) => (
              <li key={feat} className="flex items-start gap-2.5 text-sm text-ink">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-ink-muted">
          Payment processing and account creation are intentionally disabled in
          Phase 1. You can explore the full interactive sample audit workspace
          right now.
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button asChild onClick={() => onOpenChange(false)}>
            <Link href="/workspace">
              Open Sample Audit Workspace
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
