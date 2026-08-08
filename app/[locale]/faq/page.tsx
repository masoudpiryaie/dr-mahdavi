import { notFound } from "next/navigation";
import { ContentSection, PageHero } from "@/components/page-primitives";
import { copyByLocale, isLocale } from "@/lib/site-content";
import { getFaqs } from "@/lib/api/content";

export default async function FAQPage({params}:{params:Promise<{locale:string}>}) {
  const {locale}=await params; if(!isLocale(locale)) notFound(); const copy=copyByLocale[locale];
  const faqs=await getFaqs(locale); const categories=Array.from(new Set(faqs.map(item=>item.category).filter(Boolean)));
  const schema={"@context":"https://schema.org","@type":"FAQPage",mainEntity:faqs.map(item=>({"@type":"Question",name:item.q,acceptedAnswer:{"@type":"Answer",text:item.a}}))};
  return <main><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/><PageHero locale={locale} eyebrow="Patient information" title={copy.nav.faq} text={copy.labels.faqText}/><ContentSection>{categories.length>0&&<div className="filter-row" aria-label="FAQ categories">{categories.map(x=><span className="filter-chip" key={x}>{x}</span>)}</div>}<div className="faq-list">{faqs.map(item=><details key={item.id}><summary>{item.q}<span>+</span></summary><p>{item.a}</p></details>)}</div>{!faqs.length&&<div className="content-card muted">No FAQs have been published for this language yet.</div>}</ContentSection></main>;
}
