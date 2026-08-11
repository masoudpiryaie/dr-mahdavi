import Link from "next/link";
import { notFound } from "next/navigation";
import { ContentSection, PageHero } from "@/components/page-primitives";
import { copyByLocale, isLocale } from "@/lib/site-content";
import { getPosts, getServices } from "@/lib/api/content";

export default async function SearchPage({params,searchParams}:{params:Promise<{locale:string}>;searchParams:Promise<{q?:string}>}) {
  const {locale}=await params;if(!isLocale(locale))notFound();const copy=copyByLocale[locale];const {q=""}=await searchParams;const needle=q.trim().toLocaleLowerCase();
  const [services,posts]=await Promise.all([getServices(locale),getPosts(locale)]);
  const results=needle?[...services.map(s=>({title:s.title,text:s.short,href:`/${locale}/services/${s.slug}`})),...posts.map(p=>({title:p.title,text:p.excerpt,href:`/${locale}/blog/${p.slug}`}))].filter(x=>(x.title+" "+x.text).toLocaleLowerCase().includes(needle)):[];
  return <main><PageHero locale={locale} eyebrow={copy.search.eyebrow} title={copy.search.title} text={q?copy.search.resultsFor.replace("{query}",q):copy.search.intro}/><ContentSection><form className="field" action={`/${locale}/search`} style={{maxWidth:600}}><label htmlFor="q">{copy.search.label}</label><input id="q" name="q" type="search" defaultValue={q}/></form><div style={{display:"grid",gap:12,marginTop:24}}>{results.length?results.map(r=><Link key={r.href} href={r.href} className="content-card"><h2 style={{fontSize:18,marginTop:0}}>{r.title}</h2><p className="muted" style={{marginBottom:0}}>{r.text}</p></Link>):<div className="content-card muted">{q?copy.search.noResults:copy.search.enterTerm}</div>}</div></ContentSection></main>;
}
