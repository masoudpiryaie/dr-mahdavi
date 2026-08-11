"use client";
import { useState } from "react";
import { Send } from "lucide-react";
import { LoadingButton } from "@/components/loading/loading-system";
import { copyByLocale, type Locale } from "@/lib/site-content";

export function ContactForm({locale}:{locale:Locale}){
  const copy=copyByLocale[locale];
  const [loading,setLoading]=useState(false); const [done,setDone]=useState(false); const [error,setError]=useState("");
  async function submit(event:React.FormEvent<HTMLFormElement>){
    event.preventDefault();setLoading(true);setError(""); const form=new FormData(event.currentTarget);
    try{const response=await fetch("/api/contact",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({name:form.get("name"),email:form.get("email"),message:form.get("message")})}); if(!response.ok) throw new Error(copy.contactForm.requestFailed); setDone(true)}catch{setError(copy.contactForm.requestFailed)}finally{setLoading(false)}
  }
  if(done)return <div className="success-card" role="status">{copy.contactForm.success}</div>;
  return <form onSubmit={submit}><div className="form-grid two"><label className="field"><span>{copy.contactForm.name}</span><input required minLength={2} maxLength={120} name="name" autoComplete="name"/></label><label className="field"><span>{copy.contactForm.email}</span><input required type="email" maxLength={200} name="email" autoComplete="email"/></label></div><label className="field" style={{marginTop:14}}><span>{copy.contactForm.message}</span><textarea required minLength={2} name="message" maxLength={1000}/></label>{error&&<p className="field-error" role="alert">{error}</p>}<LoadingButton loading={loading} loadingLabel={copy.sending} type="submit" className="btn-primary"><Send size={17}/>{copy.contactForm.send}</LoadingButton></form>;
}
