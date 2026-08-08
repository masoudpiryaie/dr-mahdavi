import Link from "next/link";
import type { ReactNode } from "react";
import type { Locale } from "@/lib/site-content";

export function PageHero({ locale, eyebrow, title, text }: { locale: Locale; eyebrow: string; title: string; text: string }) {
  const schema={"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:`https://drmahdavi-ent.com/${locale}`},{"@type":"ListItem",position:2,name:title}]};
  return <section className="page-hero"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/><div className="container"><div className="breadcrumbs"><Link href={`/${locale}`}>{locale === "fa" ? "خانه" : locale === "ar" ? "الرئيسية" : "Home"}</Link> / {title}</div><span className="eyebrow" style={{display:"block",marginTop:18}}>{eyebrow}</span><h1 className="title">{title}</h1><p className="lead">{text}</p></div></section>;
}

export function ContentSection({ children, soft=false }: { children: ReactNode; soft?: boolean }) {
  return <section className={`section ${soft ? "soft-section" : ""}`}><div className="container">{children}</div></section>;
}

export function MedicalDisclaimer({ locale }: { locale: Locale }) {
  const text = locale === "fa" ? "اطلاعات این صفحه عمومی است و جایگزین ارزیابی یا توصیه پزشکی شخصی نیست. نتیجه و زمان بهبودی در افراد متفاوت است." : locale === "ar" ? "المعلومات هنا عامة ولا تستبدل التقييم أو النصيحة الطبية الشخصية. تختلف النتائج والتعافي بين الأفراد." : "Information on this page is general and does not replace personal medical assessment or advice. Outcomes and recovery vary between individuals.";
  return <aside className="content-card" style={{background:"#f5f9fa"}} aria-label="Medical disclaimer"><strong style={{color:"#0b2740"}}>Medical information</strong><p className="prose" style={{marginBottom:0}}>{text}</p></aside>;
}
