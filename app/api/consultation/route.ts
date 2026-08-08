import { NextResponse, type NextRequest } from "next/server";
import { consultationSchema } from "@/lib/validation/consultation";
import { sendWordPressConsultation } from "@/lib/wordpress/client";

const attempts=new Map<string,{count:number;reset:number}>();
export async function POST(request:NextRequest) {
  const ip=request.headers.get("cf-connecting-ip") || "local"; const now=Date.now(); const current=attempts.get(ip);
  if(current && current.reset>now && current.count>=5) return NextResponse.json({message:"Too many requests. Please wait and try again."},{status:429});
  attempts.set(ip,{count:current&&current.reset>now?current.count+1:1,reset:current&&current.reset>now?current.reset:now+60_000});
  let body:unknown; try{body=await request.json()}catch{return NextResponse.json({message:"Invalid request"},{status:400})}
  const parsed=consultationSchema.safeParse(body); if(!parsed.success) return NextResponse.json({message:"Please check the form fields",issues:parsed.error.flatten().fieldErrors},{status:400});
  try {
    const result=await sendWordPressConsultation(parsed.data);
    if(!result.reference) throw new Error("WordPress did not return a reference");
    return NextResponse.json({success:true,reference:result.reference},{status:201});
  } catch {
    return NextResponse.json({message:"The request service is temporarily unavailable."},{status:503});
  }
}
