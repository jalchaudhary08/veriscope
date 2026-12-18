import {NextResponse} from "next/server";
import {createClient} from "@/lib/supabase/server";
import {AUDIT_TYPES,MAX_PDF_BYTES,safeFilename} from "@/lib/audits/validation";
export const runtime="nodejs";
const fail=(error:string,status:number)=>NextResponse.json({error},{status});
const bucket="veriscope-private-documents";
export async function POST(req:Request){
 const s=await createClient();const {data:{user},error:auth}=await s.auth.getUser();if(auth||!user)return fail("Authentication required.",401);
 let body:unknown;try{body=await req.json();}catch{return fail("Invalid request.",400);}
 if(!body||typeof body!=="object")return fail("Invalid request.",400);
 const input=body as {audit_type?:unknown;title?:unknown;files?:unknown};
 const kind=String(input.audit_type??"electricity");
 if(!AUDIT_TYPES.includes(kind as never))return fail("Unsupported audit type.",400);
 if(!Array.isArray(input.files)||input.files.length<1||input.files.length>2||(kind==="comparison"&&input.files.length!==2)||(kind!=="comparison"&&input.files.length!==1))return fail("Upload one PDF, or exactly two for comparison.",400);
 const files:Array<{name:string;size:number}>=[];
 for(const item of input.files){if(!item||typeof item!=="object")return fail("Invalid file metadata.",400);const f=item as {name?:unknown;size?:unknown};if(typeof f.name!=="string"||typeof f.size!=="number"||!Number.isSafeInteger(f.size)||f.size<1||f.size>MAX_PDF_BYTES||!f.name.toLowerCase().endsWith(".pdf"))return fail("Each PDF must be between 1 byte and 20 MB.",400);files.push({name:safeFilename(f.name),size:f.size});}
 const {count,error:limitError}=await s.from("audit_runs").select("id",{count:"exact",head:true}).eq("user_id",user.id).gte("created_at",new Date(Date.now()-3600000).toISOString());
 if(limitError)return fail("Could not verify the hourly upload limit. Please retry.",503);
 if((count??0)>=10)return fail("Hourly audit limit reached.",429);
 const title=String(input.title??"Document audit").trim().slice(0,120)||"Document audit";
 const {data:run,error:runError}=await s.from("audit_runs").insert({user_id:user.id,audit_type:kind,title,source_filename:files.map(f=>f.name).join(", "),status:"queued",summary:{sample:false,document_count:files.length}} as never).select("id").single();
 const runId=(run as unknown as {id:string}|null)?.id;if(runError||!runId)return fail("Could not create audit.",500);
 const uploads:Array<{id:string;path:string;token:string;signedUrl:string;name:string;size:number}>=[];
 for(let i=0;i<files.length;i++){
  const f=files[i],path=user.id+"/"+runId+"/"+crypto.randomUUID()+"-"+f.name;
  const {data:signed,error}=await s.storage.from(bucket).createSignedUploadUrl(path,{upsert:false});
  if(error||!signed){await s.from("audit_runs").delete().eq("id",runId).eq("user_id",user.id);return fail("Could not prepare secure upload. Please retry.",500);}
  const {data:doc,error:docError}=await s.from("audit_documents").insert({audit_id:runId,user_id:user.id,document_role:i===0?"primary":"comparison",original_filename:f.name,storage_path:path,mime_type:"application/pdf",file_size_bytes:f.size,processing_status:"uploaded"} as never).select("id").single();
  const documentId=(doc as unknown as {id:string}|null)?.id;
  if(docError||!documentId){await s.storage.from(bucket).remove([path]);await s.from("audit_runs").delete().eq("id",runId).eq("user_id",user.id);return fail("Could not prepare document record.",500);}
  uploads.push({id:documentId,path,token:signed.token,signedUrl:signed.signedUrl,name:f.name,size:f.size});
 }
 return NextResponse.json({audit_id:runId,uploads},{status:201});
}
