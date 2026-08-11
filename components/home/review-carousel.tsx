"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { copyByLocale, type Locale } from "@/lib/site-content";
import type { ReviewItem } from "@/lib/api/content";

export function ReviewCarousel({locale,reviews}:{locale:Locale;reviews:ReviewItem[]}) {
  const [index,setIndex]=useState(0);
  const copy=copyByLocale[locale];
  const label=copy.reviews.label;
  if(!reviews.length) return <div className="content-card muted">{copy.empty.reviews}</div>;
  const active=reviews[index%reviews.length]; const prev=()=>setIndex(v=>(v-1+reviews.length)%reviews.length); const next=()=>setIndex(v=>(v+1)%reviews.length);
  return <div className="content-card" aria-roledescription="carousel" aria-label={label}><Quote size={28} color="#0f8b8d"/><p className="lead" style={{margin:"14px 0"}}>{active.text}</p>{active.title&&<p className="muted" style={{fontSize:12}}>{active.title}</p>}<div style={{display:"flex",gap:8,alignItems:"center"}}><button className="menu-button" type="button" onClick={prev} aria-label={copy.a11y.previousReview}><ChevronLeft size={18}/></button><span className="muted" aria-live="polite">{index+1} / {reviews.length}</span><button className="menu-button" type="button" onClick={next} aria-label={copy.a11y.nextReview}><ChevronRight size={18}/></button></div></div>;
}
