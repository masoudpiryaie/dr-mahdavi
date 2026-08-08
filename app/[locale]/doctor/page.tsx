import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContentSection, MedicalDisclaimer, PageHero } from "@/components/page-primitives";
import { copyByLocale, isLocale } from "@/lib/site-content";
import { getDoctor, stripHtml } from "@/lib/api/content";

export default async function DoctorPage({params}:{params:Promise<{locale:string}>}) {
  const {locale}=await params; if(!isLocale(locale)) notFound(); const copy=copyByLocale[locale]; const doctor=await getDoctor(locale);
  const title=doctor?.title||copy.nav.doctor; const intro=doctor?.excerpt||doctor?.summary||"";
  return <main><PageHero locale={locale} eyebrow={copy.labels.doctor} title={title} text={intro}/><ContentSection>
    {doctor?<div className="doctor-block"><div className="doctor-photo" style={{position:"relative"}}>{doctor.featuredImage&&<Image unoptimized fill src={doctor.featuredImage} alt={title} style={{objectFit:"cover",objectPosition:"62% center"}}/>}</div><div>{doctor.content?<div className="legal prose" dangerouslySetInnerHTML={{__html:doctor.content}}/>:<p className="prose">{stripHtml(doctor.excerpt)}</p>}<div style={{marginTop:20}}><Link className="btn btn-primary" href={`/${locale}/book-consultation`}>{copy.hero.book}</Link></div></div></div>:<div className="content-card muted">The doctor profile has not been published for this language yet.</div>}
    <div style={{marginTop:24}}><MedicalDisclaimer locale={locale}/></div>
  </ContentSection></main>;
}
