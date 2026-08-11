"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { CheckCircle2, Send } from "lucide-react";
import { copyByLocale, type Locale } from "@/lib/site-content";
import { createConsultationSchema, type ConsultationInput } from "@/lib/validation/consultation";
import { LoadingButton } from "@/components/loading/loading-system";
import type { Service } from "@/lib/site-content";

type Success={reference:string};
export function ConsultationForm({locale,services}:{locale:Locale;services:Service[]}) {
  const copy=copyByLocale[locale];
  const [success,setSuccess]=useState<Success|null>(null);
  const {register,handleSubmit,formState:{errors}}=useForm<ConsultationInput>({resolver:zodResolver(createConsultationSchema(copy.consultationForm.validation)),defaultValues:{language:locale,contactMethod:"phone",consent:undefined}});
  const mutation=useMutation({mutationFn:async(input:ConsultationInput)=>{const response=await fetch("/api/consultation",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(input)}); const data=await response.json() as Success & {message?:string}; if(!response.ok) throw new Error(copy.consultationForm.requestFailed); return data;},onSuccess:setSuccess});
  if(success) return <div className="success-card" role="status"><CheckCircle2 size={28}/><h2>{copy.consultationForm.successTitle}</h2><p>{copy.consultationForm.successText.replace("{reference}",success.reference)}</p></div>;
  return <form onSubmit={handleSubmit(data=>mutation.mutate(data))} noValidate aria-label={copy.consultationForm.ariaLabel}><div className="form-grid two">
    <Field label={copy.consultationForm.fullName} error={errors.fullName?.message}><input {...register("fullName")} autoComplete="name"/></Field>
    <Field label={copy.consultationForm.phone} error={errors.phone?.message}><input {...register("phone")} autoComplete="tel" inputMode="tel"/></Field>
    <Field label={copy.consultationForm.email} error={errors.email?.message}><input {...register("email")} type="email" autoComplete="email"/></Field>
    <Field label={copy.consultationForm.treatment} error={errors.treatment?.message}><select {...register("treatment")}><option value="">{copy.common.select}</option>{services.map(s=><option value={s.slug} key={s.slug}>{s.title}</option>)}</select></Field>
    <Field label={copy.consultationForm.date} error={errors.date?.message}><input {...register("date")} type="date"/></Field>
    <Field label={copy.consultationForm.time} error={errors.time?.message}><select {...register("time")}><option value="">{copy.common.select}</option><option value="morning">{copy.consultationForm.morning}</option><option value="afternoon">{copy.consultationForm.afternoon}</option><option value="evening">{copy.consultationForm.evening}</option></select></Field>
    <Field label={copy.consultationForm.language} error={errors.language?.message}><select {...register("language")}><option value="en">{copy.language.en}</option><option value="fa">{copy.language.fa}</option><option value="ar">{copy.language.ar}</option></select></Field>
    <Field label={copy.consultationForm.contactMethod} error={errors.contactMethod?.message}><select {...register("contactMethod")}><option value="phone">{copy.consultationForm.phoneMethod}</option><option value="whatsapp">{copy.consultationForm.whatsappMethod}</option><option value="email">{copy.consultationForm.emailMethod}</option></select></Field>
  </div><div className="field" style={{marginTop:15}}><label htmlFor="message">{copy.consultationForm.optionalMessage}</label><textarea id="message" {...register("message")}/>{errors.message && <span className="field-error">{errors.message.message}</span>}</div>
  <label style={{display:"flex",gap:10,alignItems:"flex-start",margin:"18px 0",fontSize:13}}><input type="checkbox" {...register("consent")} style={{width:20,height:20}}/><span>{copy.consultationForm.consent}</span></label>{errors.consent && <p className="field-error">{errors.consent.message}</p>}
  {mutation.error && <p className="field-error" role="alert">{copy.consultationForm.requestFailed}</p>}<LoadingButton loading={mutation.isPending} loadingLabel={copy.sending} className="btn-primary" type="submit"><Send size={17}/>{copy.consultationForm.send}</LoadingButton></form>;
}
function Field({label,error,children}:{label:string;error?:string;children:React.ReactNode}) {return <label className="field"><span>{label}</span>{children}{error&&<span className="field-error" role="alert">{error}</span>}</label>}
