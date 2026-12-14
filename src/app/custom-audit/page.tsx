import type { Metadata } from "next";
import { AuditProductPageView } from "@/components/shared/AuditProductPageView";

export const metadata: Metadata = {
  title: "Custom Audit | VeriScope",
  description:
    "Run plain-English audit rules across leases, insurance certificates, vendor packets, and compliance checklists.",
};

export default function CustomAuditPage() {
  return <AuditProductPageView modeId="custom" />;
}
