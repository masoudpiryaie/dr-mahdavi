import Link from "next/link";
import type { ReactNode } from "react";
import type { Locale } from "@/lib/site-content";
import { copyByLocale } from "@/lib/site-content";

export function PageHero({ locale, eyebrow, title, text }: { locale: Locale; eyebrow: string; title: string; text: string }) {
  const copy=copyByLocale[locale];
  const schema={"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:copy.nav.home,item:`https://drmahdavi-ent.com/${locale}`},{"@type":"ListItem",position:2,name:title}]};
  return <section className="page-hero"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/><div className="container"><div className="breadcrumbs"><Link href={`/${locale}`}>{copy.nav.home}</Link> / {title}</div><span className="eyebrow" style={{display:"block",marginTop:18}}>{eyebrow}</span><h1 className="title">{title}</h1><p className="lead">{text}</p></div></section>;
}

export function ContentSection({ children, soft=false }: { children: ReactNode; soft?: boolean }) {
  return <section className={`section ${soft ? "soft-section" : ""}`}><div className="container">{children}</div></section>;
}

export function MedicalDisclaimer({ locale }: { locale: Locale }) {
  const copy=copyByLocale[locale];
  return <aside className="content-card" style={{background:"#f5f9fa"}} aria-label={copy.a11y.medicalDisclaimer}><strong style={{color:"#0b2740"}}>{copy.medical.title}</strong><p className="prose" style={{marginBottom:0}}>{copy.medical.text}</p></aside>;
}
