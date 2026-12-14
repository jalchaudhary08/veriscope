import type { Metadata } from "next";
import { AuditProductPageView } from "@/components/shared/AuditProductPageView";

export const metadata: Metadata = {
  title: "Solar Bill Audit | VeriScope",
  description:
    "Reconcile net-metering export credits, inverter telemetry, and PPA rate escalators on commercial solar statements.",
};

export default function SolarBillAuditPage() {
  return <AuditProductPageView modeId="solar" />;
}
