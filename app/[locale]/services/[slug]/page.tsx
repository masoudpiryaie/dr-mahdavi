import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { ContentSection, MedicalDisclaimer, PageHero } from "@/components/page-primitives";
import { copyByLocale, isLocale } from "@/lib/site-content";
import { getService } from "@/lib/api/content";

export default async function ServicePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const copy = copyByLocale[locale];
  const service = await getService(locale, slug);
  if (!service) notFound();
  return <main><PageHero locale={locale} eyebrow={copy.nav.services} title={service.title} text={service.short}/><ContentSection>
    {service.featuredImage && <div className="doctor-photo" style={{position:"relative",minHeight:360,marginBottom:24}}><Image unoptimized fill src={service.featuredImage} alt={service.title} style={{objectFit:"cover"}}/></div>}
    <article className="content-card legal prose">
      {service.contentHtml ? <div dangerouslySetInnerHTML={{__html:service.contentHtml}}/> : <p>{service.overview}</p>}
    </article>
    <div style={{marginTop:24}}><MedicalDisclaimer locale={locale}/></div>
    <div style={{marginTop:24}}><Link className="btn btn-primary" href={`/${locale}/book-consultation`}>{copy.hero.book}<ArrowRight size={17}/></Link></div>
  </ContentSection></main>;
}
