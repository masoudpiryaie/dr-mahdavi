"use client";
import { useParams } from "next/navigation";
import { copyByLocale, isLocale } from "@/lib/site-content";

export default function ErrorPage({reset}:{error:Error & {digest?:string};reset:()=>void}){
  const params=useParams<{locale:string}>(); const locale=isLocale(params.locale)?params.locale:"en"; const copy=copyByLocale[locale];
  return <main className="page-loader"><div className="content-card" role="alert"><span className="eyebrow">{copy.errorPage.eyebrow}</span><h1>{copy.errorPage.title}</h1><p className="muted">{copy.errorPage.text}</p><button className="btn btn-primary" onClick={reset}>{copy.errorPage.retry}</button></div></main>;
}
