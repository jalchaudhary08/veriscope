import {NextResponse} from "next/server";
import {createClient} from "@/lib/supabase/server";
import {validateRule} from "@/lib/audits/validation";
export const runtime="nodejs";
type Context={params:Promise<{id:string}>};
export async function PATCH(req:Request,{params}:Context){
 const s=await createClient();
 const {data:{user}}=await s.auth.getUser();
 if(!user)return NextResponse.json({error:"Authentication required."},{status:401});
 const {id}=await params;
 let body:unknown;
 try{body=await req.json();}catch{return NextResponse.json({error:"Invalid JSON."},{status:400});}
 if(!body||typeof body!=="object"||Array.isArray(body))return NextResponse.json({error:"Invalid rule payload."},{status:400});
 const {data:current,error:readError}=await s.from("audit_rules").select("name,field_key,operator,expected_value,severity,enabled").eq("id",id).eq("user_id",user.id).single();
 if(readError||!current)return NextResponse.json({error:"Rule not found."},{status:404});
 const patch=body as Record<string,unknown>;
 const allowed=["name","field_key","operator","expected_value","severity","enabled"];
 if(Object.keys(patch).length===0||Object.keys(patch).some(k=>!allowed.includes(k)))return NextResponse.json({error:"Unsupported or empty rule update."},{status:400});
 const currentRow = current as unknown as Record<string, unknown>;
 const merged={...currentRow,...patch};
 if(typeof merged.enabled!=="boolean"||!validateRule(merged as Record<string,unknown>))return NextResponse.json({error:"Invalid rule payload."},{status:400});
 const update:Record<string,unknown>={};
 for(const key of allowed)if(Object.prototype.hasOwnProperty.call(patch,key))update[key]=patch[key];
 const {data,error}=await s.from("audit_rules").update(update as never).eq("id",id).eq("user_id",user.id).select().single();
 if(error||!data)return NextResponse.json({error:"Could not update rule."},{status:500});
 return NextResponse.json({rule:data});
}
export async function DELETE(_req:Request,{params}:Context){
 const s=await createClient();
 const {data:{user}}=await s.auth.getUser();
 if(!user)return NextResponse.json({error:"Authentication required."},{status:401});
 const {id}=await params;
 const {data,error}=await s.from("audit_rules").delete().eq("id",id).eq("user_id",user.id).select("id").single();
 if(error||!data)return NextResponse.json({error:"Rule not found."},{status:404});
 return NextResponse.json({deleted:true});
}
