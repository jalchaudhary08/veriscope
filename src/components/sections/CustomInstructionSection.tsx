"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Plus, Trash2, Loader2, RefreshCw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { type AuditModeId } from "@/data/sampleAudits";

interface Props { selectedMode: AuditModeId; }
type Rule = {
  id: string;
  name: string;
  field_key: string;
  operator: string;
  expected_value: string | null;
  severity: string;
  enabled: boolean;
};
const fields = [
  ["account_number", "Account number"], ["billing_period", "Billing period"],
  ["total_amount", "Total amount"], ["due_date", "Due date"],
  ["meter_number", "Meter number"], ["units_consumed", "Units consumed"],
  ["rate_per_unit", "Rate per unit"], ["tax_amount", "Tax amount"],
  ["invoice_number", "Invoice number"],
] as const;
const operators = [
  ["equals", "Equals"], ["not_equals", "Does not equal"],
  ["greater_than", "Greater than"], ["less_than", "Less than"],
  ["exists", "Must exist"], ["not_exists", "Must be missing"],
] as const;
const severities = ["info", "low", "medium", "high", "critical"];

export function CustomInstructionSection({ selectedMode }: Props) {
  const [rules, setRules] = useState<Rule[]>([]);
  const [name, setName] = useState("");
  const [field, setField] = useState<string>("total_amount");
  const [operator, setOperator] = useState<string>("greater_than");
  const [expected, setExpected] = useState("");
  const [severity, setSeverity] = useState("medium");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const needsValue = operator !== "exists" && operator !== "not_exists";

  async function loadRules() {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/audit-rules", { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Could not load saved rules.");
      setRules(data.rules ?? []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load saved rules.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void loadRules(); }, []);

  async function createRule(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true); setError(null); setNotice(null);
    try {
      const response = await fetch("/api/audit-rules", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name, field_key: field, operator,
          expected_value: needsValue ? expected : null, severity,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Could not save this rule.");
      setRules((current) => [data.rule, ...current]);
      setName(""); setExpected(""); setNotice("Rule saved to your account.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not save this rule.");
    } finally {
      setSaving(false);
    }
  }

  async function toggleRule(rule: Rule) {
    setError(null); setNotice(null);
    try {
      const response = await fetch(`/api/audit-rules/${rule.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ enabled: !rule.enabled }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Could not update this rule.");
      setRules((current) => current.map((item) => item.id === rule.id ? data.rule : item));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not update this rule.");
    }
  }

  async function deleteRule(id: string) {
    setError(null); setNotice(null);
    try {
      const response = await fetch(`/api/audit-rules/${id}`, { method: "DELETE" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Could not delete this rule.");
      setRules((current) => current.filter((item) => item.id !== id));
      setNotice("Rule deleted.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not delete this rule.");
    }
  }

  return (
    <section className="rounded-2xl border border-border-warm bg-cream-elevated p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">SAVED CUSTOM AUDIT RULES</p>
          <h3 className="mt-1 font-serif text-2xl text-ink">Your verification rules</h3>
        </div>
        <Badge variant="default">{rules.filter((rule) => rule.enabled).length} enabled</Badge>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
        Create structured checks that run when you select Custom Audit. Rules are saved to your signed-in account.
      </p>
      <form onSubmit={createRule} className="mt-5 space-y-3 rounded-xl border border-border-warm bg-cream p-4">
        <label className="block text-xs font-medium text-ink">Rule name
          <input required minLength={2} maxLength={100} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Flag unusually high total" className="mt-1.5 w-full rounded-lg border border-border-warm bg-white px-3 py-2.5 text-sm outline-none focus:border-accent" />
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-xs font-medium text-ink">Bill field
            <select value={field} onChange={(e) => setField(e.target.value)} className="mt-1.5 w-full rounded-lg border border-border-warm bg-white px-3 py-2.5 text-sm">
              {fields.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
          <label className="block text-xs font-medium text-ink">Condition
            <select value={operator} onChange={(e) => setOperator(e.target.value)} className="mt-1.5 w-full rounded-lg border border-border-warm bg-white px-3 py-2.5 text-sm">
              {operators.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
        </div>
        {needsValue && <label className="block text-xs font-medium text-ink">Expected value
          <input required value={expected} onChange={(e) => setExpected(e.target.value)} maxLength={200} placeholder="Enter comparison value" className="mt-1.5 w-full rounded-lg border border-border-warm bg-white px-3 py-2.5 text-sm outline-none focus:border-accent" />
        </label>}
        <div className="flex flex-wrap items-end gap-3">
          <label className="min-w-36 flex-1 text-xs font-medium text-ink">Severity
            <select value={severity} onChange={(e) => setSeverity(e.target.value)} className="mt-1.5 w-full rounded-lg border border-border-warm bg-white px-3 py-2.5 text-sm">
              {severities.map((value) => <option key={value} value={value}>{value}</option>)}
            </select>
          </label>
          <button disabled={saving} className="inline-flex items-center gap-2 rounded-lg bg-charcoal px-4 py-2.5 text-sm font-medium text-white disabled:opacity-50">
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
            Save rule
          </button>
        </div>
      </form>
      {error && <p role="alert" className="mt-3 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800">{error}</p>}
      {notice && <p role="status" className="mt-3 rounded-lg border border-green-200 bg-green-50 p-3 text-xs text-green-800">{notice}</p>}
      <div className="mt-5 flex items-center justify-between gap-3">
        <p className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">Saved rules · {selectedMode === "custom" ? "Custom Audit selected" : "Applied on Custom Audit"}</p>
        <button type="button" onClick={() => void loadRules()} className="inline-flex items-center gap-1 text-xs text-ink-muted hover:text-accent"><RefreshCw className="h-3 w-3" /> Refresh</button>
      </div>
      {loading ? <p className="mt-4 text-sm text-ink-muted">Loading saved rules…</p> : rules.length === 0 ? (
        <p className="mt-3 rounded-lg border border-dashed border-border-warm p-4 text-sm text-ink-muted">No custom rules saved yet. Add your first rule above.</p>
      ) : (
        <ul className="mt-3 space-y-2">
          {rules.map((rule) => (
            <li key={rule.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border-warm bg-cream p-3">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-ink">{rule.name}</p>
                <p className="mt-1 text-xs text-ink-muted">{rule.field_key.replaceAll("_", " ")} · {rule.operator.replaceAll("_", " ")}{rule.expected_value ? ` · ${rule.expected_value}` : ""} · {rule.severity}</p>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => void toggleRule(rule)} className={`rounded-md border px-2.5 py-1.5 text-xs ${rule.enabled ? "border-sage/40 bg-sage/10 text-sage" : "border-border-warm bg-white text-ink-muted"}`}>{rule.enabled ? "Enabled" : "Disabled"}</button>
                <button type="button" aria-label={`Delete ${rule.name}`} onClick={() => void deleteRule(rule.id)} className="rounded-md border border-border-warm bg-white p-2 text-ink-muted hover:text-red-700"><Trash2 className="h-3.5 w-3.5" /></button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
