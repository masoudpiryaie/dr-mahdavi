"use client";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HeartPulse, LoaderCircle, Search } from "lucide-react";
import type { Locale } from "@/lib/site-content";
import type { BlogPost } from "@/lib/api/content";

export function BlogList({ locale, posts }: { locale: Locale; posts: BlogPost[] }) {
  const [input,setInput]=useState(""); const [query,setQuery]=useState(""); const [category,setCategory]=useState("All"); const searching=input!==query;
  useEffect(()=>{const timer=window.setTimeout(()=>setQuery(input),280);return()=>window.clearTimeout(timer)},[input]);
  const categories=useMemo(()=>["All",...Array.from(new Set(posts.map(p=>p.category).filter(Boolean)))],[posts]);
  const filtered=useMemo(()=>posts.filter(p=>(category==="All"||p.category===category)&&(!query||(p.title+" "+p.excerpt).toLocaleLowerCase().includes(query.toLocaleLowerCase()))),[posts,category,query]);
  return <div><div className="field" style={{maxWidth:560,position:"relative"}}><label htmlFor="article-search">Search articles</label><div style={{position:"relative"}}><Search size={18} style={{position:"absolute",insetInlineStart:14,top:15,color:"#526777"}}/><input id="article-search" type="search" value={input} onChange={e=>setInput(e.target.value)} style={{paddingInlineStart:42}}/>{searching&&<LoaderCircle size={17} className="spinner" style={{position:"absolute",insetInlineEnd:14,top:15,color:"#0f8b8d"}} aria-label="Searching"/>}</div></div><div className="filter-row" style={{marginTop:16}}>{categories.map(c=><button type="button" key={c} onClick={()=>setCategory(c)} className={`filter-chip ${category===c?"active":""}`}>{c}</button>)}</div><div className="blog-grid" style={{opacity:searching?.78:1}}>{filtered.map(post=><Link className="blog-card" href={`/${locale}/blog/${post.slug}`} key={post.slug}><div className="blog-thumb">{post.featuredImage?<Image src={post.featuredImage} alt="" fill unoptimized sizes="(max-width:700px) 100vw, 33vw" style={{objectFit:"cover"}}/>:<HeartPulse size={34}/>}</div><div className="blog-body">{post.category&&<small>{post.category}</small>}<h3>{post.title}</h3><p>{post.excerpt}</p></div></Link>)}</div>{!filtered.length&&<div className="content-card muted" style={{marginTop:16}}>No matching articles.</div>}</div>;
}
