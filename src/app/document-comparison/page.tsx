import type { Metadata } from "next";
import { AuditProductPageView } from "@/components/shared/AuditProductPageView";

export const metadata: Metadata = {
  title: "Document Comparison | VeriScope",
  description:
    "Cross-check vendor invoices against signed Master Service Agreements, rate cards, and purchase orders.",
};

export default function DocumentComparisonPage() {
  return <AuditProductPageView modeId="comparison" />;
}
