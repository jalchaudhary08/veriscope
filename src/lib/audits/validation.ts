import { z } from "zod";
export const MAX_PDF_BYTES=20*1024*1024;
export const auditTypeSchema=z.enum(["electricity","solar","comparison","custom"]);
export const customRuleSchema=z.object({
 name:z.string().trim().min(2).max(100),
 field_key:z.enum(["account_number","billing_period","total_amount","due_date","meter_number","units_consumed","rate_per_unit","tax_amount","invoice_number"]),
 operator:z.enum(["equals","not_equals","greater_than","less_than","exists","not_exists"]),
 expected_value:z.string().max(200).nullable().optional(),
 severity:z.enum(["info","low","medium","high","critical"]).default("medium")
}).superRefine((v,c)=>{if(!["exists","not_exists"].includes(v.operator)&&!v.expected_value?.trim())c.addIssue({code:"custom",message:"Expected value is required.",path:["expected_value"]});});
export function validatePdf(file:File){if(!file||file.size<1||file.size>MAX_PDF_BYTES)throw new Error("Each PDF must be between 1 byte and 20 MB.");if(file.type!=="application/pdf"||!file.name.toLowerCase().endsWith(".pdf"))throw new Error("Only PDF documents are accepted.");}
export function safeFilename(name:string){const s=name.normalize("NFKC").replace(/[^a-zA-Z0-9._-]/g,"_").replace(/^\.+/,"").slice(0,120);return s.toLowerCase().endsWith(".pdf")?s:"document.pdf";}
