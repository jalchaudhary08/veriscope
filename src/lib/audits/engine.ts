import "server-only";
import type { Json } from "@/types/database";
export type AuditRule={id?:string;name:string;field_key:string;operator:string;expected_value?:string|null;severity:string};
export type AuditFinding={category:string;severity:string;title:string;description:string;evidence:NonNullable<Json>};
const patterns:Record<string,RegExp>={
 account_number:/(?:account|customer|consumer)\s*(?:no|number|#|id)?\s*[:#-]?\s*([A-Z0-9-]{5,24})/i,
 billing_period:/(?:billing period|bill period|billing cycle)\s*[:#-]?\s*([A-Z0-9 ,./-]{5,50})/i,
 total_amount:/(?:total amount due|amount due|total payable|grand total|net payable)\s*[:₹$€£ ]*([0-9,]+(?:\.\d{1,2})?)/i,
 due_date:/(?:due date|pay by|payment due)\s*[:#-]?\s*([0-9]{1,2}[./-][0-9]{1,2}[./-][0-9]{2,4}|[A-Za-z]{3,9}\s+[0-9]{1,2},?\s+[0-9]{4})/i,
 meter_number:/(?:meter|service)\s*(?:no|number|#|id)?\s*[:#-]?\s*([A-Z0-9-]{5,24})/i,
 units_consumed:/(?:units consumed|consumption|energy consumed|kwh)\s*[:#-]?\s*([0-9,]+(?:\.\d+)?)/i,
 rate_per_unit:/(?:rate per unit|unit rate|energy charge rate)\s*[:₹$€£ ]*([0-9,]+(?:\.\d{1,4})?)/i,
 tax_amount:/(?:tax|gst|vat)\s*(?:amount)?\s*[:₹$€£ ]*([0-9,]+(?:\.\d{1,2})?)/i,
 invoice_number:/(?:invoice|bill)\s*(?:no|number|#|id)\s*[:#-]?\s*([A-Z0-9-]{4,30})/i
};
export function extractFields(text:string){const out:Record<string,string>={};for(const [k,re] of Object.entries(patterns)){const m=text.match(re);if(m?.[1])out[k]=m[1].trim();}return out;}
function num(v:string){const n=Number(v.replace(/,/g,""));return Number.isFinite(n)?n:null;}
export function runAudit(fields:Record<string,string>,rules:AuditRule[]=[]):AuditFinding[]{
 const findings:AuditFinding[]=[];
 const labels:Record<string,string>={account_number:"Account number",billing_period:"Billing period",total_amount:"Total amount",due_date:"Due date",meter_number:"Meter number",units_consumed:"Units consumed",invoice_number:"Invoice number"};
 for(const [key,label] of Object.entries(labels))if(!fields[key])findings.push({category:"missing_field",severity:"low",title:label+" not detected",description:"Verify this field manually; it was not reliably extracted.",evidence:{field:key}});
 for(const rule of rules){const actual=fields[rule.field_key];let pass=false;if(rule.operator==="exists")pass=Boolean(actual);else if(rule.operator==="not_exists")pass=!actual;else if(actual&&rule.expected_value!=null){const a=num(actual),b=num(rule.expected_value);if(rule.operator==="equals")pass=a!==null&&b!==null?a===b:actual.toLowerCase()===rule.expected_value.toLowerCase();if(rule.operator==="not_equals")pass=a!==null&&b!==null?a!==b:actual.toLowerCase()!==rule.expected_value.toLowerCase();if(rule.operator==="greater_than")pass=a!==null&&b!==null&&a>b;if(rule.operator==="less_than")pass=a!==null&&b!==null&&a<b;}
 if(!pass)findings.push({category:"custom_rule",severity:rule.severity,title:"Custom rule failed: "+rule.name,description:"Observed "+(actual??"(not detected)")+"; expected "+(rule.expected_value??"(no value)")+".",evidence:{rule_id:rule.id,field:rule.field_key,operator:rule.operator,expected:rule.expected_value??null,actual:actual??null}});}
 return findings;
}
export function compareDocuments(a:Record<string,string>,b:Record<string,string>){return [...new Set([...Object.keys(a),...Object.keys(b)])].map(field=>({field,primary:a[field]??null,comparison:b[field]??null,match:a[field]!==undefined&&b[field]!==undefined&&a[field].replace(/\s/g,"").toLowerCase()===b[field].replace(/\s/g,"").toLowerCase()}));}
