import { notFound } from "next/navigation";
import { ConsultationForm } from "@/components/consultation/consultation-form";
import { ContentSection, PageHero } from "@/components/page-primitives";
import { copyByLocale, isLocale } from "@/lib/site-content";
import { getServices } from "@/lib/api/content";

export default async function BookPage({params}:{params:Promise<{locale:string}>}) {
  const {locale}=await params;if(!isLocale(locale))notFound();const copy=copyByLocale[locale]; const services=await getServices(locale);
  return <main><PageHero locale={locale} eyebrow="Consultation request" title={copy.nav.book} text="Choose a preferred time and contact method. The practice will confirm availability after reviewing your request."/><ContentSection><div style={{maxWidth:860}}><div className="content-card" style={{marginBottom:18,background:"#f5f9fa"}}><strong>Privacy note</strong><p className="muted" style={{marginBottom:0}}>Please do not include sensitive medical history in this public form. If medical documents are needed, the practice will provide an appropriate route.</p></div><ConsultationForm locale={locale} services={services}/></div></ContentSection></main>;
}
