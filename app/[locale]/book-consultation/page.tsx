import { notFound } from "next/navigation";
import { ConsultationForm } from "@/components/consultation/consultation-form";
import { ContentSection, PageHero } from "@/components/page-primitives";
import { copyByLocale, isLocale } from "@/lib/site-content";
import { getServices } from "@/lib/api/content";

export default async function BookPage({params}:{params:Promise<{locale:string}>}) {
  const {locale}=await params;if(!isLocale(locale))notFound();const copy=copyByLocale[locale]; const services=await getServices(locale);
  return <main><PageHero locale={locale} eyebrow={copy.pages.consultationEyebrow} title={copy.nav.book} text={copy.pages.consultationIntro}/><ContentSection><div style={{maxWidth:860}}><div className="content-card" style={{marginBottom:18,background:"#f5f9fa"}}><strong>{copy.pages.privacyNote}</strong><p className="muted" style={{marginBottom:0}}>{copy.pages.privacyNoteText}</p></div><ConsultationForm locale={locale} services={services}/></div></ContentSection></main>;
}
