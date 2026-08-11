"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { copyByLocale, isLocale } from "@/lib/site-content";

export default function LocalNotFound(){
  const params=useParams<{locale:string}>(); const locale=isLocale(params.locale)?params.locale:"en"; const copy=copyByLocale[locale];
  return <main className="page-loader"><div className="content-card" style={{textAlign:"center"}}><span className="eyebrow">404</span><h1>{copy.notFound.title}</h1><p className="muted">{copy.notFound.text}</p><Link className="btn btn-primary" href={`/${locale}`}>{copy.notFound.home}</Link></div></main>;
}
