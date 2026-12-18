export const MAX_PDF_BYTES=20*1024*1024;
export const MAX_REQUEST_BYTES=40*1024*1024;
export const AUDIT_TYPES=["electricity","solar","comparison","custom"] as const;
export const RULE_FIELDS=["account_number","billing_period","total_amount","due_date","meter_number","units_consumed","rate_per_unit","tax_amount","invoice_number"] as const;
export const RULE_OPERATORS=["equals","not_equals","greater_than","less_than","exists","not_exists"] as const;
export const RULE_SEVERITIES=["info","low","medium","high","critical"] as const;
export function validatePdf(file:File){if(!file||file.size<1||file.size>MAX_PDF_BYTES)throw new Error("Each PDF must be between 1 byte and 20 MB.");if(file.type!=="application/pdf"||!file.name.toLowerCase().endsWith(".pdf"))throw new Error("Only PDF documents are accepted.");}
export function safeFilename(name:string){const s=name.normalize("NFKC").replace(/[^a-zA-Z0-9._-]/g,"_").replace(/^\.+/,"").slice(0,120);return s.toLowerCase().endsWith(".pdf")?s:"document.pdf";}
export function validateRule(v:Record<string,unknown>){return typeof v.name==="string"&&v.name.trim().length>=2&&v.name.length<=100&&RULE_FIELDS.includes(v.field_key as never)&&RULE_OPERATORS.includes(v.operator as never)&&RULE_SEVERITIES.includes((v.severity??"medium") as never)&&(v.operator==="exists"||v.operator==="not_exists"||(typeof v.expected_value==="string"&&v.expected_value.length<=200));}
