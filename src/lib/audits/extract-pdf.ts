import "server-only";
export async function extractPdf(buffer:Buffer):Promise<{text:string;pages:number}>{
 const pdfjs=await import("pdfjs-dist/legacy/build/pdf.mjs");
 const task=pdfjs.getDocument({data:new Uint8Array(buffer),useSystemFonts:true,isEvalSupported:false,verbosity:0});
 const pdf=await task.promise;const chunks:string[]=[];
 for(let n=1;n<=pdf.numPages;n++){const page=await pdf.getPage(n);const content=await page.getTextContent();const line=content.items.map((x:{str?:string})=>x.str??"").join(" ").replace(/\s+/g," ").trim();if(line)chunks.push(line);}
 const text=chunks.join("\n").slice(0,500000);
 if(text.trim().length<30)throw new Error("This PDF has no usable embedded text. Scanned PDFs require OCR, which is not enabled yet.");
 return {text,pages:pdf.numPages};
}
