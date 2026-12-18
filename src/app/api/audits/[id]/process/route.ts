import {NextResponse} from "next/server";
import {createClient} from "@/lib/supabase/server";
import {extractPdf} from "@/lib/audits/extract-pdf";
import {compareDocuments,extractFields,runAudit} from "@/lib/audits/engine";
import {MAX_PDF_BYTES} from "@/lib/audits/validation";
import {reviewDocumentWithAi} from "@/lib/audits/ai-review";
export const runtime="nodejs";
const bucket="veriscope-private-documents";
const fail=(error:string,status:number)=>NextResponse.json({error},{status});
export async function POST(req:Request,{params}:{params:Promise<{id:string}>}){
 const s=await createClient();const {data:{user},error:auth}=await s.auth.getUser();if(auth||!user)return fail("Authentication required.",401);
 let aiConsent=false;
 try{const body=await req.json();aiConsent=body?.ai_consent===true;}catch{aiConsent=false;}
 const {id}=await params;
 const {data:run,error:runError}=await s.from("audit_runs").select("id,audit_type,status").eq("id",id).eq("user_id",user.id).single();
 if(runError||!run)return fail("Audit not found.",404);
 const auditRun=run as unknown as {id:string;audit_type:string;status:string};
 if(auditRun.status==="completed")return fail("This audit has already been processed.",409);
 if(auditRun.status==="processing")return fail("This audit is already being processed.",409);
 const {data:documents,error:docsError}=await s.from("audit_documents").select("id,document_role,original_filename,storage_path,file_size_bytes,processing_status").eq("audit_id",id).eq("user_id",user.id).order("created_at",{ascending:true});
 const documentRows=(documents??[]) as unknown as Array<{id:string;document_role:string;original_filename:string;storage_path:string|null;file_size_bytes:number|null;processing_status:string}>;
 if(docsError||!documentRows.length||documentRows.length>2)return fail("Uploaded documents not found.",400);
 if(documentRows.some(d=>d.processing_status==="processing"))return fail("This audit is already being processed.",409);
 const docs:Array<{id:string;role:string;fields:Record<string,string>;pages:number;text:string}>=[];
 try{
  const {data:claimed,error:claimError}=await s.from("audit_runs").update({status:"processing"} as never).eq("id",id).eq("user_id",user.id).in("status",["queued","failed"]).select("id").maybeSingle();
  if(claimError)throw new Error("Could not claim audit for processing.");
  if(!claimed)return fail("This audit is already being processed.",409);
  if(documentRows.some(d=>!d.storage_path||!d.file_size_bytes||d.file_size_bytes>MAX_PDF_BYTES))throw new Error("Invalid document metadata.");
  const {error:markError}=await s.from("audit_documents").update({processing_status:"processing",processing_error:null} as never).eq("audit_id",id).eq("user_id",user.id);
  if(markError)throw new Error("Could not mark documents for processing.");
  for(const d of documentRows){
   if(!d.storage_path||!d.file_size_bytes||d.file_size_bytes>MAX_PDF_BYTES)throw new Error("Invalid document metadata.");
   const {data:file,error:downloadError}=await s.storage.from(bucket).download(d.storage_path);
   if(downloadError||!file)throw new Error("A document could not be retrieved from private storage.");
   if(file.size!==d.file_size_bytes||file.size>MAX_PDF_BYTES)throw new Error("Uploaded file size does not match its secure upload record.");
   const bytes=Buffer.from(await file.arrayBuffer());
   if(bytes.subarray(0,5).toString("ascii")!=="%PDF-")throw new Error("Uploaded file is not a valid PDF.");
   const parsed=await extractPdf(bytes),fields=extractFields(parsed.text);
   const {error:updateError}=await s.from("audit_documents").update({page_count:parsed.pages,extracted_text:parsed.text,extracted_fields:fields,processing_status:"completed",processing_error:null} as never).eq("id",d.id).eq("user_id",user.id);
   if(updateError)throw new Error("Could not save extracted document data.");
   docs.push({id:d.id,role:d.document_role,fields,pages:parsed.pages,text:parsed.text});
  }
  const {data:rules,error:rulesError}=auditRun.audit_type==="custom"?await s.from("audit_rules").select("id,name,field_key,operator,expected_value,severity").eq("user_id",user.id).eq("enabled",true):{data:[],error:null};
  if(rulesError)throw new Error("Could not load your custom audit rules.");
  const findings=runAudit(docs[0].fields,(rules??[]) as never);
  // Review every uploaded document independently; comparison audits must not silently ignore the second file.
  const aiReviews=[];
  for (const doc of docs) {
   const review=await reviewDocumentWithAi({auditType:auditRun.audit_type,text:doc.text,fields:doc.fields,consent:aiConsent});
   aiReviews.push({document_id:doc.id,document_role:doc.role,...review});
   findings.push(...review.findings.map((finding)=>({
    ...finding,
    title:doc.role==="comparison"?"[Comparison document] "+finding.title:"[Primary document] "+finding.title,
    evidence:{...finding.evidence,document_role:doc.role,document_id:doc.id},
   })));
  }
  const aiReviewStatus=aiReviews.some(x=>x.status==="unavailable")?"unavailable":
   aiReviews.some(x=>x.status==="completed")?"completed":aiReviews[0]?.status??"not_configured";
  const comparison=docs.length===2?compareDocuments(docs[0].fields,docs[1].fields):null;
  if(comparison)for(const x of comparison.filter(v=>!v.match))findings.push({category:"document_mismatch",severity:"high",title:"Mismatch: "+x.field,description:"Documents contain different or missing values for "+x.field+".",evidence:{primary:x.primary,comparison:x.comparison}});
  const {error:deleteError}=await s.from("audit_findings").delete().eq("audit_id",id);
  if(deleteError)throw new Error("Could not clear previous audit findings.");
  if(findings.length){const {error}=await s.from("audit_findings").insert(findings.map(x=>({audit_id:id,...x})) as never);if(error)throw new Error("Unable to save findings.");}
  const summary={sample:false,ai_review_status:aiReviewStatus,document_count:docs.length,total_pages:docs.reduce((n,x)=>n+x.pages,0),fields_detected:Object.keys(docs[0].fields).length,findings:findings.length,high_severity:findings.filter(x=>["high","critical"].includes(x.severity)).length,comparison};
  const {error:done}=await s.from("audit_runs").update({status:"completed",summary,result:{engine:"deterministic-plus-optional-ai-v1",ai_reviews:aiReviews,limitations:["Scanned PDFs require OCR; OCR is not configured.","AI observations require human verification and are not a final financial determination."],documents:docs.map(x=>({id:x.id,role:x.role,pages:x.pages,fields:x.fields})),comparison},completed_at:new Date().toISOString(),error_message:null} as never).eq("id",id).eq("user_id",user.id);
  if(done)throw new Error("Could not finalize audit.");
  return NextResponse.json({audit_id:id,status:"completed",summary},{status:200});
 }catch(e){
  await s.from("audit_runs").update({status:"failed",error_message:"Processing failed. Verify the uploaded PDFs and retry."} as never).eq("id",id).eq("user_id",user.id);
  await s.from("audit_documents").update({processing_status:"failed",processing_error:"Processing failed."} as never).eq("audit_id",id).eq("user_id",user.id);
  return fail(e instanceof Error?e.message:"Processing failed.",422);
 }
}
