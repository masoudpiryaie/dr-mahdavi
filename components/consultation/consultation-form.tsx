"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { CheckCircle2, Send } from "lucide-react";
import type { Locale } from "@/lib/site-content";
import { consultationSchema, type ConsultationInput } from "@/lib/validation/consultation";
import { LoadingButton } from "@/components/loading/loading-system";
import type { Service } from "@/lib/site-content";

type Success={reference:string};
export function ConsultationForm({locale,services}:{locale:Locale;services:Service[]}) {
  const [success,setSuccess]=useState<Success|null>(null);
  const {register,handleSubmit,formState:{errors}}=useForm<ConsultationInput>({resolver:zodResolver(consultationSchema),defaultValues:{language:locale,contactMethod:"phone",consent:undefined}});
  const mutation=useMutation({mutationFn:async(input:ConsultationInput)=>{const response=await fetch("/api/consultation",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(input)}); const data=await response.json() as Success & {message?:string}; if(!response.ok) throw new Error(data.message||"Request failed"); return data;},onSuccess:setSuccess});
  if(success) return <div className="success-card" role="status"><CheckCircle2 size={28}/><h2>Request received</h2><p>Your reference is <strong>{success.reference}</strong>. The practice will review your preferred time and contact you to confirm. This is not yet a confirmed appointment.</p></div>;
  return <form onSubmit={handleSubmit(data=>mutation.mutate(data))} noValidate aria-label="Consultation request"><div className="form-grid two">
    <Field label="Full name" error={errors.fullName?.message}><input {...register("fullName")} autoComplete="name"/></Field>
    <Field label="Phone" error={errors.phone?.message}><input {...register("phone")} autoComplete="tel" inputMode="tel"/></Field>
    <Field label="Email" error={errors.email?.message}><input {...register("email")} type="email" autoComplete="email"/></Field>
    <Field label="Preferred treatment" error={errors.treatment?.message}><select {...register("treatment")}><option value="">Select…</option>{services.map(s=><option value={s.slug} key={s.slug}>{s.title}</option>)}</select></Field>
    <Field label="Preferred date" error={errors.date?.message}><input {...register("date")} type="date"/></Field>
    <Field label="Preferred time" error={errors.time?.message}><select {...register("time")}><option value="">Select…</option><option value="morning">Morning</option><option value="afternoon">Afternoon</option><option value="evening">Evening</option></select></Field>
    <Field label="Preferred language" error={errors.language?.message}><select {...register("language")}><option value="en">English</option><option value="fa">فارسی</option><option value="ar">العربية</option></select></Field>
    <Field label="Preferred contact method" error={errors.contactMethod?.message}><select {...register("contactMethod")}><option value="phone">Phone</option><option value="whatsapp">WhatsApp</option><option value="email">Email</option></select></Field>
  </div><div className="field" style={{marginTop:15}}><label htmlFor="message">Optional message — please do not include sensitive medical history</label><textarea id="message" {...register("message")}/>{errors.message && <span className="field-error">{errors.message.message}</span>}</div>
  <label style={{display:"flex",gap:10,alignItems:"flex-start",margin:"18px 0",fontSize:13}}><input type="checkbox" {...register("consent")} style={{width:20,height:20}}/><span>I agree that the practice may use these contact details to respond to my consultation request. I have read the privacy information.</span></label>{errors.consent && <p className="field-error">{errors.consent.message}</p>}
  {mutation.error && <p className="field-error" role="alert">{mutation.error.message}</p>}<LoadingButton loading={mutation.isPending} loadingLabel={locale==="fa"?"در حال ارسال...":locale==="ar"?"جارٍ الإرسال...":"Sending..."} className="btn-primary" type="submit"><Send size={17}/>Send consultation request</LoadingButton></form>;
}
function Field({label,error,children}:{label:string;error?:string;children:React.ReactNode}) {return <label className="field"><span>{label}</span>{children}{error&&<span className="field-error" role="alert">{error}</span>}</label>}
