"use client";
import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { X } from "lucide-react";
import type { Locale } from "@/lib/site-content";
import { copyByLocale } from "@/lib/site-content";
import type { GalleryCase } from "@/lib/api/content";

export function GalleryClient({locale,items}:{locale:Locale;items:GalleryCase[]}) {
  const allCategory="__all__"; const [category,setCategory]=useState(allCategory); const router=useRouter(); const pathname=usePathname(); const params=useSearchParams();
  const selected=params.get("case"); const active=items.find(c=>c.id===selected); const categories=useMemo(()=>[allCategory,...Array.from(new Set(items.map(c=>c.treatment).filter(Boolean)))],[items]);
  const cases=useMemo(()=>category===allCategory?items:items.filter(c=>c.treatment===category),[category,items]); const copy=copyByLocale[locale];
  const open=(id:string)=>router.push(`${pathname}?case=${encodeURIComponent(id)}`,{scroll:false}); const close=()=>router.back();
  return <>{categories.length>1&&<div className="filter-row" role="group" aria-label={copy.a11y.treatmentFilter}>{categories.map(c=><button key={c} type="button" className={`filter-chip ${category===c?"active":""}`} onClick={()=>setCategory(c)}>{c===allCategory?copy.common.all:c.replaceAll("-"," ")}</button>)}</div>}
    <div className="card-grid">{cases.map(item=><article className="case-card" key={item.id}><button type="button" onClick={()=>open(item.id)} style={{border:0,padding:0,width:"100%",background:"transparent",textAlign:"inherit",cursor:"pointer"}} aria-label={copy.a11y.openCase.replace("{title}",item.title)}><CaseVisual item={item} before={copy.labels.before} after={copy.labels.after}/><div className="case-body"><h3>{item.title}</h3><p>{item.summary}</p>{item.resultTime&&<p style={{marginTop:7,color:"#0b6b6d"}}>{item.resultTime}</p>}</div></button></article>)}</div>
    {!cases.length&&<div className="content-card muted">{copy.empty.galleryCases}</div>}
    {active&&<div role="dialog" aria-modal="true" aria-labelledby="case-title" style={{position:"fixed",inset:0,zIndex:80,background:"rgba(8,43,58,.62)",display:"grid",placeItems:"center",padding:16}} onClick={close}><div className="content-card" style={{width:"min(760px,100%)",maxHeight:"88vh",overflow:"auto",position:"relative",padding:24}} onClick={e=>e.stopPropagation()}><button type="button" className="menu-button" style={{position:"absolute",top:12,insetInlineEnd:12}} onClick={close} aria-label={copy.a11y.closeCase}><X size={20}/></button><h2 id="case-title" className="section-title">{active.title}</h2><CaseVisual item={active} before={copy.labels.before} after={copy.labels.after}/><p className="prose">{active.summary}</p>{active.resultTime&&<p className="muted">{active.resultTime}</p>}</div></div>}
  </>;
}

function CaseVisual({item,before,after}:{item:GalleryCase;before:string;after:string}) {
  return <div className="case-visual"><div className="case-half" style={item.beforeImage?{backgroundImage:`url(${item.beforeImage})`,backgroundSize:"cover",backgroundPosition:"center"}:undefined}><span className="case-label">{before}</span></div><div className="case-half" style={item.afterImage?{backgroundImage:`url(${item.afterImage})`,backgroundSize:"cover",backgroundPosition:"center"}:undefined}><span className="case-label">{after}</span></div></div>;
}
