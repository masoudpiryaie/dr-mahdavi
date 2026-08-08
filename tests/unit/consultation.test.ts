import { describe, expect, it } from "vitest";
import { consultationSchema } from "@/lib/validation/consultation";

describe("consultationSchema",()=>{
  it("accepts the public non-medical request fields",()=>{expect(consultationSchema.safeParse({fullName:"Test Patient",phone:"+49 1234567",email:"test@example.com",treatment:"septoplasty",date:"2030-01-10",time:"morning",language:"en",contactMethod:"email",message:"Please contact me.",consent:true}).success).toBe(true)});
  it("rejects invalid contact details and missing consent",()=>{expect(consultationSchema.safeParse({fullName:"T",phone:"12",email:"wrong",treatment:"",date:"",time:"",language:"en",contactMethod:"email",consent:false}).success).toBe(false)});
});
