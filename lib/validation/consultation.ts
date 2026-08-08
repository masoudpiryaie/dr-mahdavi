import { z } from "zod";

export const consultationSchema=z.object({
  fullName:z.string().trim().min(2,"Please enter your full name").max(100),
  phone:z.string().trim().min(7,"Please enter a valid phone number").max(30),
  email:z.string().trim().email("Please enter a valid email"),
  treatment:z.string().min(1,"Please select a treatment"),
  date:z.string().min(1,"Please select a preferred date"),
  time:z.string().min(1,"Please select a preferred time"),
  language:z.enum(["en","fa","ar"]),
  contactMethod:z.enum(["phone","whatsapp","email"]),
  message:z.string().max(1000,"Message is too long").optional(),
  consent:z.literal(true,{message:"Privacy consent is required"}),
});
export type ConsultationInput=z.infer<typeof consultationSchema>;
