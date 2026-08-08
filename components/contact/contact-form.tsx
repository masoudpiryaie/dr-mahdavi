"use client";
import { useState } from "react";
import { Send } from "lucide-react";
import { LoadingButton } from "@/components/loading/loading-system";

export function ContactForm(){
  const [loading,setLoading]=useState(false); const [done,setDone]=useState(false); const [error,setError]=useState("");
  async function submit(event:React.FormEvent<HTMLFormElement>){
    event.preventDefault();setLoading(true);setError(""); const form=new FormData(event.currentTarget);
    try{const response=await fetch("/api/contact",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({name:form.get("name"),email:form.get("email"),message:form.get("message")})}); const data=await response.json() as {message?:string}; if(!response.ok) throw new Error(data.message||"Request failed"); setDone(true)}catch(e){setError(e instanceof Error?e.message:"Request failed")}finally{setLoading(false)}
  }
  if(done)return <div className="success-card" role="status">Message received. The practice will reply using the contact details you provided.</div>;
  return <form onSubmit={submit}><div className="form-grid two"><label className="field"><span>Name</span><input required minLength={2} maxLength={120} name="name" autoComplete="name"/></label><label className="field"><span>Email</span><input required type="email" maxLength={200} name="email" autoComplete="email"/></label></div><label className="field" style={{marginTop:14}}><span>Message — do not include sensitive medical information</span><textarea required minLength={2} name="message" maxLength={1000}/></label>{error&&<p className="field-error" role="alert">{error}</p>}<LoadingButton loading={loading} loadingLabel="Sending..." type="submit" className="btn-primary"><Send size={17}/>Send message</LoadingButton></form>;
}
