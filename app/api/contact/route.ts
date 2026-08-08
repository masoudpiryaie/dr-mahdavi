import { NextResponse, type NextRequest } from "next/server";
import { contactSchema } from "@/lib/validation/contact";
import { sendWordPressContact } from "@/lib/wordpress/client";

const attempts = new Map<string,{count:number;reset:number}>();

export async function POST(request: NextRequest) {
  const ip=request.headers.get("cf-connecting-ip")||"local"; const now=Date.now(); const current=attempts.get(ip);
  if(current&&current.reset>now&&current.count>=5) return NextResponse.json({message:"Too many requests. Please wait and try again."},{status:429});
  attempts.set(ip,{count:current&&current.reset>now?current.count+1:1,reset:current&&current.reset>now?current.reset:now+60_000});
  let body:unknown; try{body=await request.json()}catch{return NextResponse.json({message:"Invalid request"},{status:400})}
  const parsed=contactSchema.safeParse(body); if(!parsed.success) return NextResponse.json({message:"Please check the form fields"},{status:400});
  try {
    const result=await sendWordPressContact(parsed.data);
    return NextResponse.json({success:true,reference:typeof result.reference==="string"?result.reference:undefined},{status:201});
  } catch {
    return NextResponse.json({message:"The message service is temporarily unavailable."},{status:503});
  }
}
