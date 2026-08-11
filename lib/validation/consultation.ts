import { z } from "zod";

export type ConsultationValidationMessages={fullName:string;phone:string;email:string;treatment:string;date:string;time:string;message:string;consent:string};
const defaultMessages:ConsultationValidationMessages={fullName:"Please enter your full name",phone:"Please enter a valid phone number",email:"Please enter a valid email",treatment:"Please select a treatment",date:"Please select a preferred date",time:"Please select a preferred time",message:"Message is too long",consent:"Privacy consent is required"};

export const createConsultationSchema=(messages:ConsultationValidationMessages=defaultMessages)=>z.object({
  fullName:z.string().trim().min(2,messages.fullName).max(100),
  phone:z.string().trim().min(7,messages.phone).max(30),
  email:z.string().trim().email(messages.email),
  treatment:z.string().min(1,messages.treatment),
  date:z.string().min(1,messages.date),
  time:z.string().min(1,messages.time),
  language:z.enum(["en","fa","ar"]),
  contactMethod:z.enum(["phone","whatsapp","email"]),
  message:z.string().max(1000,messages.message).optional(),
  consent:z.literal(true,{message:messages.consent}),
});
export const consultationSchema=createConsultationSchema();
export type ConsultationInput=z.infer<typeof consultationSchema>;
