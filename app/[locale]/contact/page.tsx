import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContentSection, PageHero } from "@/components/page-primitives";
import { copyByLocale, isLocale } from "@/lib/site-content";
import { ContactForm } from "@/components/contact/contact-form";
import { getContentPage, getSettings } from "@/lib/api/content";

export default async function ContactPage({params}:{params:Promise<{locale:string}>}) {
  const {locale}=await params;if(!isLocale(locale))notFound();const copy=copyByLocale[locale]; const [settings,page]=await Promise.all([getSettings(),getContentPage(locale,"contact")]);
  return <main><PageHero locale={locale} eyebrow={copy.pages.contactEyebrow} title={page?.title||copy.nav.contact} text={page?.excerpt||copy.pages.contactIntro}/><ContentSection>{page?.content&&<article className="content-card legal prose" style={{marginBottom:24}} dangerouslySetInnerHTML={{__html:page.content}}/>}<div className="content-grid two"><div><div className="content-card"><h2>{copy.pages.practiceContact}</h2>{settings.address&&<p><MapPin size={16} style={{display:"inline",marginInlineEnd:8}}/>{settings.address}</p>}{settings.phone&&<p><Phone size={16} style={{display:"inline",marginInlineEnd:8}}/>{settings.phone}</p>}{settings.whatsapp&&<p><MessageCircle size={16} style={{display:"inline",marginInlineEnd:8}}/>{settings.whatsapp}</p>}{settings.email&&<p><Mail size={16} style={{display:"inline",marginInlineEnd:8}}/>{settings.email}</p>}{settings.hours&&<p><Clock size={16} style={{display:"inline",marginInlineEnd:8}}/>{settings.hours}</p>}<Link className="btn btn-primary" href={`/${locale}/book-consultation`}>{copy.nav.book}</Link></div></div><div className="doctor-photo" style={{position:"relative",minHeight:420}}>{page?.featuredImage&&<Image unoptimized fill src={page.featuredImage} alt={copy.pages.practiceImageAlt} style={{objectFit:"cover"}}/>}</div></div><div className="content-card" style={{marginTop:24}}><h2>{copy.pages.sendMessage}</h2><ContactForm locale={locale}/></div></ContentSection></main>;
}
