import {NextResponse} from "next/server";
import {createClient} from "@/lib/supabase/server";
import {extractPdf} from "@/lib/audits/extract-pdf";
import {compareDocuments,extractFields,runAudit} from "@/lib/audits/engine";
import {AUDIT_TYPES,MAX_PDF_BYTES,MAX_REQUEST_BYTES,safeFilename,validatePdf} from "@/lib/audits/validation";
export const runtime="nodejs";
const bucket="veriscope-private-documents";
const fail=(error:string,status:number)=>NextResponse.json({error},{status});
export async function POST(req:Request){
 const s=await createClient();const {data:{user},error:auth}=await s.auth.getUser();if(auth||!user)return fail("Authentication required.",401);
 const {count}=await s.from("audit_runs").select("id",{count:"exact",head:true}).eq("user_id",user.id).gte("created_at",new Date(Date.now()-3600000).toISOString());if((count??0)>=10)return fail("Hourly audit limit reached.",429);
 let form:FormData;try{form=await req.formData();}catch{return fail("Invalid multipart request.",400);}
 const kind=String(form.get("audit_type")??"electricity");if(!AUDIT_TYPES.includes(kind as never))return fail("Unsupported audit type.",400);
 const files=form.getAll("files").filter((x):x is File=>x instanceof File);if(files.length<1||files.length>2||(kind==="comparison"&&files.length!==2)||(kind!=="comparison"&&files.length!==1))return fail("Upload one PDF, or exactly two for comparison.",400);
 try{files.forEach(validatePdf);if(files.reduce((n,f)=>n+f.size,0)>MAX_REQUEST_BYTES)throw new Error("Combined PDF upload must be 4 MB or smaller.");}catch(e){return fail(e instanceof Error?e.message:"Invalid PDF.",400);}
 const title=String(form.get("title")??"Document audit").trim().slice(0,120)||"Document audit";
 const {data:run,error:re}=await s.from("audit_runs").insert({user_id:user.id,audit_type:kind,title,source_filename:files.map(f=>f.name).join(", "),status:"processing",summary:{sample:false,document_count:files.length}} as never).select("id").single();const runId=(run as unknown as {id:string}|null)?.id;if(re||!runId)return fail("Could not create audit.",500);
 const paths:string[]=[];
 try{
  const docs:Array<{id:string;role:string;fields:Record<string,string>;pages:number}>=[];
  for(let i=0;i<files.length;i++){
   const f=files[i],bytes=Buffer.from(await f.arrayBuffer());if(bytes.length>MAX_PDF_BYTES||bytes.subarray(0,5).toString("ascii")!=="%PDF-")throw new Error("Invalid PDF file or size.");
   const path=user.id+"/"+runId+"/"+crypto.randomUUID()+"-"+safeFilename(f.name);
   const {error:up}=await s.storage.from(bucket).upload(path,bytes,{contentType:"application/pdf",upsert:false});if(up)throw new Error("Private upload failed.");paths.push(path);
   const {data:doc,error:de}=await s.from("audit_documents").insert({audit_id:runId,user_id:user.id,document_role:i===0?"primary":"comparison",original_filename:safeFilename(f.name),storage_path:path,mime_type:"application/pdf",file_size_bytes:bytes.length,processing_status:"processing"} as never).select("id").single();const documentId=(doc as unknown as {id:string}|null)?.id;if(de||!documentId)throw new Error("Document record failed.");
   const parsed=await extractPdf(bytes),fields=extractFields(parsed.text);
   const {error:se}=await s.from("audit_documents").update({page_count:parsed.pages,extracted_text:parsed.text,extracted_fields:fields,processing_status:"completed"} as never).eq("id",documentId).eq("user_id",user.id);if(se)throw new Error("Could not persist extracted fields.");
   docs.push({id:documentId,role:i===0?"primary":"comparison",fields,pages:parsed.pages});
  }
  const {data:rules}=kind==="custom"?await s.from("audit_rules").select("id,name,field_key,operator,expected_value,severity").eq("user_id",user.id).eq("enabled",true):{data:[]};
  const findings=runAudit(docs[0].fields,(rules??[]) as never);const comparison=docs.length===2?compareDocuments(docs[0].fields,docs[1].fields):null;
  if(comparison)for(const x of comparison.filter(v=>!v.match))findings.push({category:"document_mismatch",severity:"high",title:"Mismatch: "+x.field,description:"Documents contain different or missing values for "+x.field+".",evidence:{primary:x.primary,comparison:x.comparison}});
  if(findings.length){const {error}=await s.from("audit_findings").insert(findings.map(x=>({audit_id:runId,...x})) as never);if(error)throw new Error("Unable to save findings.");}
  const summary={sample:false,document_count:docs.length,total_pages:docs.reduce((n,x)=>n+x.pages,0),fields_detected:Object.keys(docs[0].fields).length,findings:findings.length,high_severity:findings.filter(x=>["high","critical"].includes(x.severity)).length,comparison};
  const {error:done}=await s.from("audit_runs").update({status:"completed",summary,result:{engine:"embedded-text-regex-v1",limitations:["Scanned PDFs require OCR; OCR is not configured.","External AI verification is not configured."],documents:docs.map(x=>({id:x.id,role:x.role,pages:x.pages,fields:x.fields})),comparison},completed_at:new Date().toISOString(),error_message:null} as never).eq("id",runId).eq("user_id",user.id);if(done)throw new Error("Could not finalize audit.");
  return NextResponse.json({audit_id:runId,status:"completed",summary},{status:201});
 }catch(e){await s.from("audit_runs").update({status:"failed",error_message:"Processing failed. Verify the PDF and retry."} as never).eq("id",runId).eq("user_id",user.id);await s.from("audit_documents").update({processing_status:"failed",processing_error:"Processing failed."} as never).eq("audit_id",runId).eq("user_id",user.id);if(paths.length)await s.storage.from(bucket).remove(paths);return fail(e instanceof Error?e.message:"Processing failed.",422);}
}
