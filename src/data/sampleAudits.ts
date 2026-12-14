export type AuditModeId = "electricity" | "solar" | "comparison" | "custom";

export interface SampleDocument {
  id: string;
  filename: string;
  pages: number;
  sizeLabel: string;
  docType: string;
  included: boolean;
}

export interface AuditFindingRow {
  id: string;
  document: string;
  category: string;
  expectedValue: string;
  billedOrFoundValue: string;
  varianceAmount: string;
  status: "Verified" | "Warning" | "Discrepancy";
  pageRef: string;
  summary: string;
}

export interface DiscrepancyCheckpoint {
  id: string;
  code: string;
  title: string;
  badge: string;
  severity: "Discrepancy" | "Missing Data" | "Calculation Error" | "Verified";
  sourceDoc: string;
  pageRef: string;
  explanation: string;
  expectedFormula: string;
  observedOutput: string;
  financialImpact: string;
}

export interface AuditModeConfig {
  id: AuditModeId;
  code: string;
  slug: string;
  title: string;
  shortTitle: string;
  oneLiner: string;
  tagline: string;
  description: string;
  keyChecks: string[];
  exampleResult: {
    label: string;
    value: string;
    detail: string;
  };
  supportedDocuments: string[];
  sampleLabel: string;
  heroFilename: string;
  heroEntity: string;
  heroStatus: "FLAGGED" | "VERIFIED";
  heroMetrics: {
    label: string;
    value: string;
    subtext: string;
    tone?: "default" | "accent" | "sage";
  }[];
  heroBottomNote: string;
  heroBottomVariance: string;
  sampleDocuments: SampleDocument[];
  defaultInstruction: string;
  rulePresets: { label: string; rule: string }[];
  kpis: {
    totalDocs: string;
    verifiedChecks: string;
    flaggedItems: string;
    identifiedVariance: string;
  };
  findings: AuditFindingRow[];
  checkpoints: DiscrepancyCheckpoint[];
}

export const AUDIT_MODES: Record<AuditModeId, AuditModeConfig> = {
  electricity: {
    id: "electricity",
    code: "AUDIT 01",
    slug: "/electricity-bill-audit",
    title: "Electricity Bill Audit",
    shortTitle: "Electricity Bill",
    oneLiner:
      "Verify commercial utility bills against tariff schedules, demand peaks, and rider surcharges.",
    tagline: "Tariff, demand charge & meter math verification",
    description:
      "Audits commercial utility PDFs against published tariff schedules to catch peak-demand miscalculations, duplicate fuel surcharges, and wrong meter multipliers.",
    keyChecks: [
      "kWh tier math vs. published utility tariff schedule",
      "Billed peak kVA demand vs. 15-minute interval logs",
      "Fuel adjustment rider rate & duplicate surcharge check",
      "Omitted power-factor credits (>= 0.95 threshold)",
    ],
    exampleResult: {
      label: "SAMPLE FINDING",
      value: "+$1,418.50 variance flagged",
      detail: "Fuel rider overcharge (+$1,240.80) + omitted PF credit (+$177.70)",
    },
    supportedDocuments: [
      "Commercial Utility Invoices (PDF)",
      "Published Tariff Rate Schedules (GS-2 / GS-3 / TOU)",
      "15-Minute Meter Interval Summaries",
      "Prior-Month Utility Statements for Ratchet Checks",
    ],
    sampleLabel: "SAMPLE COMMERCIAL UTILITY AUDIT",
    heroFilename: "SAMPLE_UTILITY_BILL_OCT_2026.PDF",
    heroEntity: "Apex Cold Storage — Meter #88412-B",
    heroStatus: "FLAGGED",
    heroMetrics: [
      {
        label: "BILLED DEMAND (KVA)",
        value: "482.0 kVA",
        subtext: "Tariff GS-3 Peak Rate",
      },
      {
        label: "METER MULTIPLIER",
        value: "40x (Sample)",
        subtext: "Matches Interval Log",
        tone: "sage",
      },
      {
        label: "FUEL ADJUSTMENT",
        value: "+$1,240.80",
        subtext: "Applied at wrong tier",
        tone: "accent",
      },
      {
        label: "MISSING FIELD",
        value: "PF Credit",
        subtext: "Power factor 0.96 omitted",
      },
    ],
    heroBottomNote: "Sample Audit Hash: #VRS-EL-9041 · Page 2 & Tariff Schedule C",
    heroBottomVariance: "$1,418.50 Sample Variance",
    sampleDocuments: [
      {
        id: "el-1",
        filename: "SAMPLE_UTILITY_BILL_OCT_2026.PDF",
        pages: 4,
        sizeLabel: "1.4 MB",
        docType: "Monthly Utility Invoice",
        included: true,
      },
      {
        id: "el-2",
        filename: "SAMPLE_TARIFF_SCHEDULE_GS3.PDF",
        pages: 12,
        sizeLabel: "2.1 MB",
        docType: "Tariff Rate Book",
        included: true,
      },
      {
        id: "el-3",
        filename: "SAMPLE_15MIN_INTERVAL_SUMMARY.PDF",
        pages: 6,
        sizeLabel: "940 KB",
        docType: "Meter Interval Export",
        included: true,
      },
    ],
    defaultInstruction:
      "Verify kWh tier math against Tariff GS-3, confirm peak demand (kVA) matches the 15-minute interval summary, flag omitted power-factor credits above 0.95, and check for duplicate rider surcharges.",
    rulePresets: [
      {
        label: "Verify demand ratchet",
        rule: "Check if billed demand exceeds actual 15-min peak without an active 11-month ratchet clause.",
      },
      {
        label: "Audit fuel rider rate",
        rule: "Compare billed fuel adjustment $/kWh against the published monthly utility rider table.",
      },
      {
        label: "Check power factor credit",
        rule: "Flag invoices where measured power factor >= 0.95 but no reactive credit is applied.",
      },
    ],
    kpis: {
      totalDocs: "3",
      verifiedChecks: "14",
      flaggedItems: "3",
      identifiedVariance: "$1,418.50",
    },
    findings: [
      {
        id: "f-el-1",
        document: "SAMPLE_UTILITY_BILL_OCT_2026.PDF",
        category: "Fuel Adjustment Rider",
        expectedValue: "$0.0182 / kWh",
        billedOrFoundValue: "$0.0246 / kWh",
        varianceAmount: "+$1,240.80",
        status: "Discrepancy",
        pageRef: "Page 2, Line 14",
        summary: "Billed at prior-quarter fuel rider rate instead of October GS-3 schedule.",
      },
      {
        id: "f-el-2",
        document: "SAMPLE_UTILITY_BILL_OCT_2026.PDF",
        category: "Power Factor Credit",
        expectedValue: "-$177.70 credit",
        billedOrFoundValue: "Omitted ($0.00)",
        varianceAmount: "+$177.70",
        status: "Warning",
        pageRef: "Page 3, Meter Block",
        summary: "Measured PF is 0.962 (>0.95 threshold), qualifying for a 1.5% demand credit.",
      },
      {
        id: "f-el-3",
        document: "SAMPLE_15MIN_INTERVAL_SUMMARY.PDF",
        category: "Peak Demand (kVA)",
        expectedValue: "482.0 kVA",
        billedOrFoundValue: "482.0 kVA",
        varianceAmount: "$0.00",
        status: "Verified",
        pageRef: "Page 1, Peak Row",
        summary: "Billed demand matches highest 15-minute interval recorded on Oct 14.",
      },
      {
        id: "f-el-4",
        document: "SAMPLE_TARIFF_SCHEDULE_GS3.PDF",
        category: "Customer Fixed Charge",
        expectedValue: "$215.00 / mo",
        billedOrFoundValue: "$215.00 / mo",
        varianceAmount: "$0.00",
        status: "Verified",
        pageRef: "Page 1, Line 1",
        summary: "Fixed service charge matches GS-3 commercial classification.",
      },
    ],
    checkpoints: [
      {
        id: "cp-el-1",
        code: "01",
        title: "Fuel Adjustment Rider Rate Mismatch",
        badge: "+$1,240.80",
        severity: "Discrepancy",
        sourceDoc: "SAMPLE_UTILITY_BILL_OCT_2026.PDF",
        pageRef: "Page 2, Line 14",
        explanation:
          "The utility invoice applied a $0.0246/kWh fuel adjustment factor across 193,875 kWh, whereas the active October Tariff GS-3 rider schedule specifies $0.0182/kWh.",
        expectedFormula: "193,875 kWh × $0.0182 = $3,528.53",
        observedOutput: "193,875 kWh × $0.0246 = $4,769.33",
        financialImpact: "+$1,240.80 overcharge (Sample)",
      },
      {
        id: "cp-el-2",
        code: "02",
        title: "Omitted Power Factor Credit (>0.95 Threshold)",
        badge: "MISSING CREDIT",
        severity: "Missing Data",
        sourceDoc: "SAMPLE_UTILITY_BILL_OCT_2026.PDF",
        pageRef: "Page 3, Meter Telemetry",
        explanation:
          "Meter telemetry on Page 3 reports a 0.962 lagging power factor. Under Tariff GS-3 Section 8.4, accounts maintaining >= 0.95 receive a 1.5% credit on demand charges, which was omitted.",
        expectedFormula: "$11,846.67 Demand × 1.5% = -$177.70",
        observedOutput: "Credit line omitted ($0.00)",
        financialImpact: "+$177.70 missed credit (Sample)",
      },
      {
        id: "cp-el-3",
        code: "03",
        title: "Line-Item Subtotal Rounding & Tax Base Check",
        badge: "VERIFIED",
        severity: "Verified",
        sourceDoc: "SAMPLE_UTILITY_BILL_OCT_2026.PDF",
        pageRef: "Page 1, Summary",
        explanation:
          "State utility tax (6.25%) was recalculated against the pre-tax energy and demand subtotal. Arithmetic matches the printed tax line within $0.01 rounding tolerance.",
        expectedFormula: "Subtotal × 6.25% = $1,148.12",
        observedOutput: "Billed State Tax = $1,148.12",
        financialImpact: "$0.00 variance",
      },
    ],
  },
  solar: {
    id: "solar",
    code: "AUDIT 02",
    slug: "/solar-bill-audit",
    title: "Solar Bill Audit",
    shortTitle: "Solar Bill",
    oneLiner:
      "Reconcile net-metering credits, inverter export kWh, and PPA escalation rates.",
    tagline: "Net-metering credits, export kWh & PPA rate checks",
    description:
      "Cross-checks solar utility statements against inverter production logs and PPA agreements to catch uncredited net-metering exports and wrong escalation rates.",
    keyChecks: [
      "Inverter export telemetry vs. utility NEM credited kWh",
      "PPA $/kWh billing vs. contractual annual escalation cap",
      "Unused net-metering credit bank rollover verification",
      "Missing SREC / REC certificate serial references",
    ],
    exampleResult: {
      label: "SAMPLE FINDING",
      value: "3,310 kWh uncredited ($628.90)",
      detail: "Oct 18–22 inverter export missing from utility NEM credit table",
    },
    supportedDocuments: [
      "Utility Net-Metering (NEM) Statements",
      "Inverter Production & Telemetry Exports (PDF)",
      "Power Purchase Agreement (PPA) Rate Exhibits",
      "Quarterly SREC / REC Settlement Summaries",
    ],
    sampleLabel: "SAMPLE SOLAR NET-METERING AUDIT",
    heroFilename: "SAMPLE_SOLAR_NEM_STATEMENT.PDF",
    heroEntity: "Sunridge Logistics — Array 240 kW",
    heroStatus: "FLAGGED",
    heroMetrics: [
      {
        label: "INVERTER EXPORT",
        value: "18,420 kWh",
        subtext: "Verified Inverter Log",
        tone: "sage",
      },
      {
        label: "UTILITY CREDITED",
        value: "15,110 kWh",
        subtext: "3,310 kWh uncredited",
        tone: "accent",
      },
      {
        label: "PPA ESCALATION",
        value: "2.0% / yr",
        subtext: "Matches Year-3 Annex",
      },
      {
        label: "REC SERIAL REF",
        value: "Missing",
        subtext: "Required on Q3 annex",
      },
    ],
    heroBottomNote: "Sample Audit Hash: #VRS-SL-3108 · Inverter Log vs. NEM Bill",
    heroBottomVariance: "$628.90 Sample Variance",
    sampleDocuments: [
      {
        id: "sl-1",
        filename: "SAMPLE_SOLAR_NEM_STATEMENT.PDF",
        pages: 5,
        sizeLabel: "1.6 MB",
        docType: "Net Metering Statement",
        included: true,
      },
      {
        id: "sl-2",
        filename: "SAMPLE_INVERTER_GENERATION_LOG.PDF",
        pages: 8,
        sizeLabel: "1.1 MB",
        docType: "Inverter Production Report",
        included: true,
      },
      {
        id: "sl-3",
        filename: "SAMPLE_PPA_RATE_EXHIBIT_B.PDF",
        pages: 3,
        sizeLabel: "620 KB",
        docType: "PPA Pricing Schedule",
        included: true,
      },
    ],
    defaultInstruction:
      "Reconcile utility net-metering export credits against inverter generation totals, verify PPA Year-3 escalation cap at 2.0%, and flag missing REC serial numbers or rollover bank balances.",
    rulePresets: [
      {
        label: "Reconcile export kWh",
        rule: "Flag any gap > 2% between inverter export telemetry and utility NEM credited kWh.",
      },
      {
        label: "Check PPA escalation cap",
        rule: "Verify billed $/kWh rate does not exceed the contractual annual escalation percentage.",
      },
      {
        label: "Track credit rollover bank",
        rule: "Confirm prior-month unused NEM credit balance carries forward accurately.",
      },
    ],
    kpis: {
      totalDocs: "3",
      verifiedChecks: "11",
      flaggedItems: "2",
      identifiedVariance: "$628.90",
    },
    findings: [
      {
        id: "f-sl-1",
        document: "SAMPLE_SOLAR_NEM_STATEMENT.PDF",
        category: "Export Credit Volume",
        expectedValue: "18,420 kWh",
        billedOrFoundValue: "15,110 kWh",
        varianceAmount: "$628.90",
        status: "Discrepancy",
        pageRef: "Page 2, Export Table",
        summary: "3,310 kWh exported during Oct 18–22 missing from utility net-metering credit.",
      },
      {
        id: "f-sl-2",
        document: "SAMPLE_SOLAR_NEM_STATEMENT.PDF",
        category: "REC Certificate ID",
        expectedValue: "Required ID",
        billedOrFoundValue: "Blank field",
        varianceAmount: "$0.00",
        status: "Warning",
        pageRef: "Page 4, Footer",
        summary: "Quarterly SREC registration reference omitted from summary block.",
      },
      {
        id: "f-sl-3",
        document: "SAMPLE_PPA_RATE_EXHIBIT_B.PDF",
        category: "PPA Unit Rate",
        expectedValue: "$0.114 / kWh",
        billedOrFoundValue: "$0.114 / kWh",
        varianceAmount: "$0.00",
        status: "Verified",
        pageRef: "Page 1, Clause 4.2",
        summary: "Year-3 escalated rate matches signed Exhibit B schedule.",
      },
    ],
    checkpoints: [
      {
        id: "cp-sl-1",
        code: "01",
        title: "Uncredited Net-Metering Export Gap",
        badge: "$628.90",
        severity: "Discrepancy",
        sourceDoc: "SAMPLE_SOLAR_NEM_STATEMENT.PDF",
        pageRef: "Page 2, Export Table",
        explanation:
          "Inverter telemetry recorded 18,420 kWh exported to the grid, but the utility NEM statement only credited 15,110 kWh, leaving 3,310 kWh uncredited.",
        expectedFormula: "18,420 kWh × $0.19/kWh = $3,499.80",
        observedOutput: "15,110 kWh × $0.19/kWh = $2,870.90",
        financialImpact: "$628.90 uncredited export (Sample)",
      },
      {
        id: "cp-sl-2",
        code: "02",
        title: "Missing Quarterly SREC Registration ID",
        badge: "MISSING FIELD",
        severity: "Missing Data",
        sourceDoc: "SAMPLE_SOLAR_NEM_STATEMENT.PDF",
        pageRef: "Page 4, Footer",
        explanation:
          "The quarterly SREC certificate serial number is required for environmental attribute tracking and was left blank on Page 4.",
        expectedFormula: "Valid SREC Registry Serial ID",
        observedOutput: "Field blank",
        financialImpact: "Compliance review needed",
      },
      {
        id: "cp-sl-3",
        code: "03",
        title: "PPA Year-3 Escalation Cap Verification",
        badge: "VERIFIED",
        severity: "Verified",
        sourceDoc: "SAMPLE_PPA_RATE_EXHIBIT_B.PDF",
        pageRef: "Page 1, Clause 4.2",
        explanation:
          "Confirmed the billed $0.114/kWh rate matches the 2.0% annual escalation cap specified in Exhibit B.",
        expectedFormula: "$0.1096 × (1.02)^2 = $0.114/kWh",
        observedOutput: "Billed Rate = $0.114/kWh",
        financialImpact: "$0.00 variance",
      },
    ],
  },
  comparison: {
    id: "comparison",
    code: "AUDIT 03",
    slug: "/document-comparison",
    title: "Document Comparison",
    shortTitle: "Doc Comparison",
    oneLiner:
      "Cross-check vendor invoices or revised quotes against signed contracts and rate cards.",
    tagline: "Side-by-side contract, quote & invoice diffing",
    description:
      "Compares two or more PDFs—such as a signed Master Services Agreement against vendor invoices or revised quotes—surfacing price drift, scope changes, and missing clauses.",
    keyChecks: [
      "Unit prices & hourly rates vs. signed MSA rate card",
      "Silent payment term shifts (e.g., Net 45 vs. Net 15)",
      "Missing Purchase Order (PO) or change-order approvals",
      "Indemnity caps, renewal notice windows & tax status",
    ],
    exampleResult: {
      label: "SAMPLE FINDING",
      value: "+$2,840.00 rate drift flagged",
      detail: "Invoice #409 billed $165/hr vs. $145/hr contracted MSA rate",
    },
    supportedDocuments: [
      "Master Services Agreements (MSA) & SOWs",
      "Vendor Invoices & Progress Billing Statements",
      "Revised Quotes vs. Original Proposals",
      "Signed Change Orders & Amendments",
    ],
    sampleLabel: "SAMPLE CONTRACT VS. INVOICE DIFF",
    heroFilename: "SAMPLE_MSA_VS_INVOICE_409.PDF",
    heroEntity: "Northstar Freight — Q4 Renewal",
    heroStatus: "FLAGGED",
    heroMetrics: [
      {
        label: "CONTRACTED RATE",
        value: "$145.00 / hr",
        subtext: "Signed MSA Schedule A",
        tone: "sage",
      },
      {
        label: "INVOICED RATE",
        value: "$165.00 / hr",
        subtext: "+$20/hr unapproved drift",
        tone: "accent",
      },
      {
        label: "PAYMENT TERMS",
        value: "Net 45 -> Net 15",
        subtext: "Term changed silently",
        tone: "accent",
      },
      {
        label: "INDEMNITY CAP",
        value: "$1,000,000",
        subtext: "Matches both drafts",
      },
    ],
    heroBottomNote: "Sample Audit Hash: #VRS-CMP-7720 · 2 Documents Cross-Checked",
    heroBottomVariance: "$2,840.00 Sample Variance",
    sampleDocuments: [
      {
        id: "cmp-1",
        filename: "SAMPLE_SIGNED_MSA_2026.PDF",
        pages: 18,
        sizeLabel: "2.8 MB",
        docType: "Baseline Agreement",
        included: true,
      },
      {
        id: "cmp-2",
        filename: "SAMPLE_VENDOR_INVOICE_409.PDF",
        pages: 3,
        sizeLabel: "540 KB",
        docType: "Billing Invoice",
        included: true,
      },
      {
        id: "cmp-3",
        filename: "SAMPLE_CHANGE_ORDER_02.PDF",
        pages: 2,
        sizeLabel: "410 KB",
        docType: "Amendment",
        included: false,
      },
    ],
    defaultInstruction:
      "Compare Invoice #409 line items, hourly rates, and payment terms against the signed MSA Schedule A. Flag any unapproved rate increases, altered Net terms, or missing PO numbers.",
    rulePresets: [
      {
        label: "Detect rate card drift",
        rule: "Flag any invoiced unit price or hourly rate higher than the baseline MSA rate card.",
      },
      {
        label: "Check payment term changes",
        rule: "Alert if invoice Net payment days differ from the signed agreement.",
      },
      {
        label: "Verify PO & tax status",
        rule: "Confirm Purchase Order ID is present and tax-exempt status is honored.",
      },
    ],
    kpis: {
      totalDocs: "2",
      verifiedChecks: "19",
      flaggedItems: "2",
      identifiedVariance: "$2,840.00",
    },
    findings: [
      {
        id: "f-cmp-1",
        document: "SAMPLE_VENDOR_INVOICE_409.PDF",
        category: "Hourly Rate Drift",
        expectedValue: "$145.00 / hr",
        billedOrFoundValue: "$165.00 / hr",
        varianceAmount: "+$2,840.00",
        status: "Discrepancy",
        pageRef: "Page 1, Line 3 (142 hrs)",
        summary: "Billed $20/hr above MSA Schedule A rate without signed Change Order.",
      },
      {
        id: "f-cmp-2",
        document: "SAMPLE_VENDOR_INVOICE_409.PDF",
        category: "Payment Terms",
        expectedValue: "Net 45",
        billedOrFoundValue: "Net 15",
        varianceAmount: "Term Conflict",
        status: "Warning",
        pageRef: "Page 1, Header",
        summary: "Invoice states Net 15; signed MSA Section 6.1 specifies Net 45.",
      },
      {
        id: "f-cmp-3",
        document: "SAMPLE_SIGNED_MSA_2026.PDF",
        category: "Liability Cap",
        expectedValue: "$1,000,000",
        billedOrFoundValue: "$1,000,000",
        varianceAmount: "$0.00",
        status: "Verified",
        pageRef: "Page 11, Clause 12.2",
        summary: "Limitation of liability matches baseline template.",
      },
    ],
    checkpoints: [
      {
        id: "cp-cmp-1",
        code: "01",
        title: "Unapproved Hourly Rate Drift (+$20/hr)",
        badge: "+$2,840.00",
        severity: "Discrepancy",
        sourceDoc: "SAMPLE_VENDOR_INVOICE_409.PDF",
        pageRef: "Page 1, Line 3",
        explanation:
          "Invoice #409 billed 142 engineering hours at $165.00/hr without an approved Change Order, exceeding the signed MSA Schedule A rate of $145.00/hr.",
        expectedFormula: "142 hrs × $145.00 = $20,590.00",
        observedOutput: "142 hrs × $165.00 = $23,430.00",
        financialImpact: "+$2,840.00 overcharge (Sample)",
      },
      {
        id: "cp-cmp-2",
        code: "02",
        title: "Silent Payment Term Change (Net 45 → Net 15)",
        badge: "TERM CONFLICT",
        severity: "Missing Data",
        sourceDoc: "SAMPLE_VENDOR_INVOICE_409.PDF",
        pageRef: "Page 1, Header",
        explanation:
          "Invoice header lists Net 15 payment terms, conflicting with Section 6.1 of the signed Master Services Agreement (Net 45).",
        expectedFormula: "MSA Sec 6.1 = Net 45",
        observedOutput: "Invoice Header = Net 15",
        financialImpact: "AP hold recommended",
      },
      {
        id: "cp-cmp-3",
        code: "03",
        title: "Limitation of Liability Clause Match",
        badge: "VERIFIED",
        severity: "Verified",
        sourceDoc: "SAMPLE_SIGNED_MSA_2026.PDF",
        pageRef: "Page 11, Clause 12.2",
        explanation:
          "Indemnity and limitation of liability cap ($1,000,000) matches the approved baseline agreement.",
        expectedFormula: "Cap = $1,000,000",
        observedOutput: "Cap = $1,000,000",
        financialImpact: "$0.00 variance",
      },
    ],
  },
  custom: {
    id: "custom",
    code: "AUDIT 04",
    slug: "/custom-audit",
    title: "Custom Audit",
    shortTitle: "Custom Audit",
    oneLiner:
      "Write plain-English audit rules for any PDF packet—CAM leases, freight bills, or claims.",
    tagline: "Plain-English rules applied to any PDF batch",
    description:
      "Describe your own audit checklist in plain English—freight bills, lease CAM reconciliations, medical claims, or tax packets—and receive structured findings with page citations.",
    keyChecks: [
      "Custom exclusion rules (e.g., flag CapEx pass-throughs)",
      "Percentage caps & pro-rata allocation math",
      "Required exhibit, signature, or certificate checks",
      "Structured JSON / CSV checklist compilation",
    ],
    exampleResult: {
      label: "SAMPLE FINDING",
      value: "+$4,895.00 CAM overcharge",
      detail: "Excluded roofing CapEx ($4,120) + 8% admin fee vs. 5% cap ($775)",
    },
    supportedDocuments: [
      "Commercial Lease CAM Reconciliations",
      "Freight & Logistics Carrier Invoices",
      "Insurance Claims & Policy Endorsements",
      "Any Structured B2B Financial PDF Batch",
    ],
    sampleLabel: "SAMPLE CUSTOM LEASE CAM AUDIT",
    heroFilename: "SAMPLE_CAM_RECONCILIATION_2026.PDF",
    heroEntity: "Harbor Retail Unit 4B — CAM Audit",
    heroStatus: "FLAGGED",
    heroMetrics: [
      {
        label: "PRO-RATA SHARE",
        value: "14.20%",
        subtext: "Matches Lease Sec 4.1",
        tone: "sage",
      },
      {
        label: "CAPEX EXCLUSION",
        value: "$4,120.00",
        subtext: "Roofing CapEx included",
        tone: "accent",
      },
      {
        label: "ADMIN FEE CAP",
        value: "5.0% Max",
        subtext: "Billed at 8.0% (+3%)",
        tone: "accent",
      },
      {
        label: "INSURANCE PROOF",
        value: "Attached",
        subtext: "Exhibit D verified",
      },
    ],
    heroBottomNote: "Sample Audit Hash: #VRS-CST-5509 · Custom Rule Set (4 Rules)",
    heroBottomVariance: "$4,895.00 Sample Variance",
    sampleDocuments: [
      {
        id: "cst-1",
        filename: "SAMPLE_CAM_RECONCILIATION_2026.PDF",
        pages: 9,
        sizeLabel: "1.9 MB",
        docType: "Annual CAM Statement",
        included: true,
      },
      {
        id: "cst-2",
        filename: "SAMPLE_RETAIL_LEASE_EXCERPT.PDF",
        pages: 6,
        sizeLabel: "1.2 MB",
        docType: "Lease Rules Reference",
        included: true,
      },
    ],
    defaultInstruction:
      "Check that tenant pro-rata share equals 14.20%, exclude any capital expenditure (CapEx) items such as roof replacement, and verify the landlord management fee does not exceed the 5.0% lease cap.",
    rulePresets: [
      {
        label: "Exclude CapEx items",
        rule: "Flag any structural or roof capital expenditure passed through as operating CAM.",
      },
      {
        label: "Cap admin fee at 5%",
        rule: "Recalculate management/admin fee and flag if percentage exceeds 5.0% of operating expenses.",
      },
      {
        label: "Verify pro-rata %",
        rule: "Confirm tenant square footage / total GLA equals exactly 14.20%.",
      },
    ],
    kpis: {
      totalDocs: "2",
      verifiedChecks: "9",
      flaggedItems: "2",
      identifiedVariance: "$4,895.00",
    },
    findings: [
      {
        id: "f-cst-1",
        document: "SAMPLE_CAM_RECONCILIATION_2026.PDF",
        category: "Excluded CapEx Pass-Through",
        expectedValue: "$0.00 (Excluded)",
        billedOrFoundValue: "$4,120.00 share",
        varianceAmount: "+$4,120.00",
        status: "Discrepancy",
        pageRef: "Page 4, Line 22",
        summary: "Roof membrane replacement ($29,014 total) is a CapEx item excluded under Lease Sec 4.4.",
      },
      {
        id: "f-cst-2",
        document: "SAMPLE_CAM_RECONCILIATION_2026.PDF",
        category: "Admin Fee Cap",
        expectedValue: "5.0% ($1,291.67)",
        billedOrFoundValue: "8.0% ($2,066.67)",
        varianceAmount: "+$775.00",
        status: "Discrepancy",
        pageRef: "Page 7, Summary",
        summary: "Management fee billed at 8.0% instead of the 5.0% maximum cap.",
      },
      {
        id: "f-cst-3",
        document: "SAMPLE_RETAIL_LEASE_EXCERPT.PDF",
        category: "Pro-Rata Allocation",
        expectedValue: "14.20%",
        billedOrFoundValue: "14.20%",
        varianceAmount: "$0.00",
        status: "Verified",
        pageRef: "Page 2, Sec 4.1",
        summary: "4,260 sq ft / 30,000 sq ft GLA verified.",
      },
    ],
    checkpoints: [
      {
        id: "cp-cst-1",
        code: "01",
        title: "Excluded Capital Expenditure (Roof Replacement)",
        badge: "+$4,120.00",
        severity: "Discrepancy",
        sourceDoc: "SAMPLE_CAM_RECONCILIATION_2026.PDF",
        pageRef: "Page 4, Line 22",
        explanation:
          "Roof membrane replacement ($29,014 total) was included in operating CAM expenses. Lease Section 4.4 explicitly excludes structural capital expenditures.",
        expectedFormula: "$0.00 (CapEx Excluded)",
        observedOutput: "$29,014 × 14.20% = $4,120.00",
        financialImpact: "+$4,120.00 overcharge (Sample)",
      },
      {
        id: "cp-cst-2",
        code: "02",
        title: "Management / Admin Fee Exceeds 5.0% Cap",
        badge: "+$775.00",
        severity: "Discrepancy",
        sourceDoc: "SAMPLE_CAM_RECONCILIATION_2026.PDF",
        pageRef: "Page 7, Summary",
        explanation:
          "Landlord billed an 8.0% administrative fee ($2,066.67) against operating expenses, exceeding the 5.0% cap ($1,291.67) in Lease Section 4.2.",
        expectedFormula: "$25,833.33 × 5.0% = $1,291.67",
        observedOutput: "$25,833.33 × 8.0% = $2,066.67",
        financialImpact: "+$775.00 overcharge (Sample)",
      },
      {
        id: "cp-cst-3",
        code: "03",
        title: "Tenant Pro-Rata GLA Share Verification",
        badge: "VERIFIED",
        severity: "Verified",
        sourceDoc: "SAMPLE_RETAIL_LEASE_EXCERPT.PDF",
        pageRef: "Page 2, Sec 4.1",
        explanation:
          "Tenant rentable area (4,260 sq ft) divided by building total GLA (30,000 sq ft) equals exactly 14.20%.",
        expectedFormula: "4,260 / 30,000 = 14.20%",
        observedOutput: "Billed Share = 14.20%",
        financialImpact: "$0.00 variance",
      },
    ],
  },
};

export const SAMPLE_DISCREPANCY_CHECKPOINTS: DiscrepancyCheckpoint[] = [
  ...AUDIT_MODES.electricity.checkpoints,
  {
    id: "cp-4",
    code: "04",
    title: "15-Minute Peak Demand Interval Cross-Check",
    badge: "482.0 KVA",
    severity: "Verified",
    sourceDoc: "SAMPLE_15MIN_INTERVAL_SUMMARY.PDF",
    pageRef: "Page 1, Oct 14 14:30",
    explanation:
      "Cross-referenced the 482.0 kVA billed demand against the exported 15-minute meter interval log. Peak interval on Oct 14 at 14:30 confirms 482.0 kVA with no phantom ratchet.",
    expectedFormula: "Max(Interval kVA) = 482.0 kVA",
    observedOutput: "Billed Demand = 482.0 kVA",
    financialImpact: "$0.00 variance",
  },
  {
    id: "cp-5",
    code: "05",
    title: "Missing Meter Calibration Certificate Reference",
    badge: "MISSING FIELD",
    severity: "Missing Data",
    sourceDoc: "SAMPLE_UTILITY_BILL_OCT_2026.PDF",
    pageRef: "Page 4, Compliance Block",
    explanation:
      "Commercial accounts above 400 kVA require an annual CT/PT calibration date on the statement footer. The field is blank on this sample PDF and flagged for follow-up.",
    expectedFormula: "Calibration Date <= 365 days",
    observedOutput: "Field empty / not printed",
    financialImpact: "Compliance review needed",
  },
];

export const FAQ_ITEMS = [
  {
    question: "What happens in Phase 1 vs. full production?",
    answer:
      "This Phase 1 release is the complete interactive multi-page frontend preview. All document queues, audit modes, discrepancy checkpoints, and ROI estimates run locally in your browser using clearly labeled sample data without uploading real files or connecting to a backend.",
  },
  {
    question: "Which PDF types work best with VeriScope?",
    answer:
      "VeriScope is designed for structured and semi-structured B2B PDFs: commercial electricity and solar net-metering bills, tariff schedules, vendor invoices, Master Services Agreements, and lease CAM reconciliations.",
  },
  {
    question: "How are discrepancies verified against source documents?",
    answer:
      "Every flagged calculation error, missing field, or rate mismatch is paired with the exact source filename, page reference, expected formula, and observed figure so finance and operations teams can verify findings in seconds.",
  },
  {
    question: "Can we write custom audit rules without engineering help?",
    answer:
      "Yes. Using the Custom Audit mode, teams describe what to check in plain English—such as excluding CapEx items, enforcing a 5% management fee cap, or checking Net 45 payment terms—and preview the structured rule set before running.",
  },
  {
    question: "How does pricing work across the three plans?",
    answer:
      "You can run a single batch with the $29 one-time audit pass, subscribe at $99/month for ongoing monthly audits and custom rules, or choose the $799/year plan for annual teams with multi-document comparison workflows.",
  },
];
