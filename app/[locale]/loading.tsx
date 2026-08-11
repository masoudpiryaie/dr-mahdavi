"use client";
import { useParams } from "next/navigation";
import { copyByLocale, isLocale } from "@/lib/site-content";

export default function Loading() {
  const params=useParams<{locale:string}>(); const locale=isLocale(params.locale)?params.locale:"en"; const copy=copyByLocale[locale];
  return <><div className="route-progress" role="status" aria-live="polite"><span className="sr-only">{copy.loading}</span></div><div className="page-loader" aria-busy="true"><div className="loader-card"><div className="skeleton" style={{height:18,width:"28%"}}/><div className="skeleton" style={{height:54,width:"86%"}}/><div className="skeleton" style={{height:18,width:"70%"}}/><div className="skeleton" style={{height:280}}/></div></div></>;
}
