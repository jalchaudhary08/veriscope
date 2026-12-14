import Link from "next/link";
import { ArrowUpRight, Bell, Building2, LockKeyhole, ShieldCheck, UserRound } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";

const groups = [
  { title: "Personal profile", detail: "Name, email address and account preferences.", icon: UserRound, state: "Available after sign-in" },
  { title: "Organisation", detail: "Workspace name, team members and roles.", icon: Building2, state: "Backend setup pending" },
  { title: "Security", detail: "Authentication, sessions and account protection.", icon: LockKeyhole, state: "Backend setup pending" },
  { title: "Notifications", detail: "Audit completion and important account updates.", icon: Bell, state: "Not configured" },
];

export default function SettingsPage() {
  return <AppShell title="Workspace settings" eyebrow="PREFERENCES / CONFIGURATION">
    <div className="grid gap-4">{groups.map(({title,detail,icon:Icon,state}) => <section key={title} className="flex flex-col gap-4 rounded-2xl border border-border-warm bg-cream-elevated p-5 sm:flex-row sm:items-center"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-warm bg-cream text-accent"><Icon className="h-5 w-5" /></span><div className="min-w-0 flex-1"><h2 className="font-semibold">{title}</h2><p className="mt-1 text-sm text-ink-muted">{detail}</p></div><span className="w-fit rounded-full bg-cream-muted px-3 py-1.5 font-mono text-[10px] uppercase tracking-wide text-ink-subtle">{state}</span></section>)}</div>
    <div className="mt-8 rounded-2xl border border-border-warm bg-cream-muted/60 p-5"><div className="flex items-center gap-2 font-semibold"><ShieldCheck className="h-4 w-4 text-sage" /> Security and data handling</div><p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted">Do not upload confidential customer documents to this preview. Production authentication, access controls and storage policies will be implemented and tested before launch.</p><Link href="/security" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent">Read security overview <ArrowUpRight className="h-4 w-4" /></Link></div>
  </AppShell>;
}
