import "server-only";
import { inflateSync, inflateRawSync } from "node:zlib";
function unescapePdf(s:string){return s.replace(/\\([nrtbf()\\])/g,(_,c:string)=>({n:"\n",r:"\r",t:"\t",b:"\b",f:"\f","(":"(",")":")","\\":"\\"}[c]??c)).replace(/\\([0-7]{1,3})/g,(_,o:string)=>String.fromCharCode(parseInt(o,8)));}
export async function extractPdf(buffer:Buffer):Promise<{text:string;pages:number}>{
 const raw=buffer.toString("latin1");const streams:string[]=[];const re=/<<(.*?)>>\s*stream\r?\n([\s\S]*?)\r?\nendstream/g;let m:RegExpExecArray|null;
 while((m=re.exec(raw))!==null){let body=m[2];if(/\/FlateDecode/.test(m[1])){try{body=inflateSync(Buffer.from(body,"latin1")).toString("latin1");}catch{try{body=inflateRawSync(Buffer.from(body,"latin1")).toString("latin1");}catch{continue;}}}streams.push(body);}
 const source=streams.length?streams.join("\n"):raw;const pieces:string[]=[];const op=/\(((?:\\.|[^\\)])*)\)\s*Tj|\[((?:.|\n)*?)\]\s*TJ/g;
 while((m=op.exec(source))!==null){if(m[1]!==undefined)pieces.push(unescapePdf(m[1]));else{const ss=m[2].match(/\(((?:\\.|[^\\)])*)\)/g)??[];for(const s of ss)pieces.push(unescapePdf(s.slice(1,-1)));}}
 let text=pieces.join(" ").replace(/[^\x20-\x7E\n\r\t₹€£]/g," ").replace(/\s+/g," ").trim();
 if(text.length<30)text=[...source.matchAll(/\(((?:\\.|[^\\)]){3,})\)/g)].map(x=>unescapePdf(x[1])).join(" ").replace(/\s+/g," ").trim();
 const pages=(raw.match(/\/Type\s*\/Page\b/g)||[]).length;if(text.length<30)throw new Error("No readable embedded PDF text detected. Scanned PDFs require OCR, which is not enabled yet.");
 return {text:text.slice(0,500000),pages:pages||1};
}
