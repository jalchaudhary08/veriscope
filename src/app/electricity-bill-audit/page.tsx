import type { Metadata } from "next";
import { AuditProductPageView } from "@/components/shared/AuditProductPageView";

export const metadata: Metadata = {
  title: "Electricity Bill Audit | VeriScope",
  description:
    "Audit commercial utility bills against published tariff schedules, demand peaks, and fuel adjustment riders.",
};

export default function ElectricityBillAuditPage() {
  return <AuditProductPageView modeId="electricity" />;
}
