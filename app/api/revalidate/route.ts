import { NextResponse, type NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
export async function POST(request:NextRequest){const secret=request.headers.get("x-revalidate-secret");if(!process.env.NEXT_REVALIDATE_SECRET||secret!==process.env.NEXT_REVALIDATE_SECRET)return NextResponse.json({message:"Unauthorized"},{status:401});let body:{path?:string}={};try{body=await request.json()}catch{};const path=body.path?.startsWith("/")?body.path:"/";revalidatePath(path);return NextResponse.json({revalidated:true,path});}
