import {NextResponse} from "next/server";
import {createClient} from "@/lib/supabase/server";
export const runtime="nodejs";
export const dynamic="force-dynamic";
type Row={record_type:string;field:string;value:unknown;severity?:string;description?:string;evidence?:unknown};
function cell(value:unknown){const raw=value==null?"":typeof value==="string"?value:JSON.stringify(value);const firstMeaningful=raw.replace(/^[\u0000-\u0020]+/,"")[0];const safe=["=","+","-","@"].includes(firstMeaningful)?"'"+raw:raw;return '"' + safe.replace(/"/g,'""') + '"' ;}
function makeCsv(rows:Row[]){const headers=["Record type","Field","Value","Severity","Description","Evidence"];return "\uFEFF"+[headers,...rows.map(r=>[r.record_type,r.field,r.value,r.severity??"",r.description??"",r.evidence??""])].map(row=>row.map(cell).join(",")).join("\r\n");}
export async function GET(_req:Request,{params}:{params:Promise<{id:string}>}){
 const supabase=await createClient();const {data:{user},error:authError}=await supabase.auth.getUser();
 if(authError||!user)return NextResponse.json({error:"Authentication required."},{status:401});
 const {id}=await params;const {data:audit,error:auditError}=await supabase.from("audit_runs").select("id,title,audit_type,status,source_filename,summary,result,created_at,completed_at").eq("id",id).eq("user_id",user.id).maybeSingle();
 if(auditError||!audit)return NextResponse.json({error:"Audit not found."},{status:404});
 const auditRow=audit as unknown as {id:string;title:string;audit_type:string;status:string;source_filename:string|null;summary:Record<string,unknown>|null;result:Record<string,unknown>|null;created_at:string;completed_at:string|null};
 const [{data:documents,error:documentsError},{data:findings,error:findingsError}]=await Promise.all([
  supabase.from("audit_documents").select("document_role,original_filename,file_size_bytes,page_count,extracted_fields,processing_status").eq("audit_id",id).eq("user_id",user.id),
  supabase.from("audit_findings").select("category,severity,title,description,evidence").eq("audit_id",id).order("created_at",{ascending:true})
 ]);
 if(documentsError||findingsError)return NextResponse.json({error:"Could not load audit report."},{status:500});
 const documentRows=(documents??[]) as unknown as Array<{document_role:string;original_filename:string;file_size_bytes:number;page_count:number|null;extracted_fields:Record<string,unknown>|null;processing_status:string}>;
 const findingRows=(findings??[]) as unknown as Array<{category:string;severity:string;title:string;description:string|null;evidence:unknown}>;
 const rows:Row[]=[{record_type:"Audit",field:"Title",value:auditRow.title},{record_type:"Audit",field:"Audit type",value:auditRow.audit_type},{record_type:"Audit",field:"Status",value:auditRow.status},{record_type:"Audit",field:"Source files",value:auditRow.source_filename},{record_type:"Audit",field:"Created at",value:auditRow.created_at},{record_type:"Audit",field:"Completed at",value:auditRow.completed_at}];
 for(const [key,value] of Object.entries((auditRow.summary??{}) as Record<string,unknown>))rows.push({record_type:"Summary",field:key,value});
 for(const doc of documentRows){rows.push({record_type:"Document",field:"Filename",value:doc.original_filename},{record_type:"Document",field:"Role",value:doc.document_role},{record_type:"Document",field:"Processing status",value:doc.processing_status},{record_type:"Document",field:"Page count",value:doc.page_count});for(const [key,value] of Object.entries((doc.extracted_fields??{}) as Record<string,unknown>))rows.push({record_type:"Extracted field",field:key,value});}
 for(const finding of findingRows)rows.push({record_type:"Finding",field:finding.title,value:finding.category,severity:finding.severity,description:finding.description??"",evidence:finding.evidence??{}});
 for(const [key,value] of Object.entries((auditRow.result??{}) as Record<string,unknown>))rows.push({record_type:"Result payload",field:key,value});
 return new Response(makeCsv(rows),{status:200,headers:{"Content-Type":"text/csv; charset=utf-8","Content-Disposition":'attachment; filename="veriscope-audit-'+id+'.csv"',"Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff"}});
}
