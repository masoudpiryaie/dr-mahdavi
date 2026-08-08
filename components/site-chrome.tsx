"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, Menu, MessageCircle, Phone, X } from "lucide-react";
import type { Locale } from "@/lib/site-content";
import { copyByLocale } from "@/lib/site-content";
import type { PracticeSettings } from "@/lib/api/content";

const navItems = [
  ["home", ""], ["doctor", "/doctor"], ["services", "/services"], ["gallery", "/before-after"],
  ["blog", "/blog"], ["faq", "/faq"], ["contact", "/contact"],
] as const;

export function SiteHeader({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const copy = copyByLocale[locale];
  return (
    <header className="header">
      <div className="container header-inner">
        <Link className="brand" href={`/${locale}`} aria-label="Dr. Mahdavi home">
          <span className="brand-mark" aria-hidden>م</span>
          <span className="brand-copy"><strong>Dr. Mahdavi</strong><span>ENT & Facial Aesthetic Surgeon</span></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map(([key, href]) => <Link key={key} className="nav-link" href={`/${locale}${href}`}>{copy.nav[key]}</Link>)}
        </nav>
        <div className="header-actions">
          <LanguageSwitcher locale={locale} />
          <Link className="btn btn-primary desktop-book" href={`/${locale}/book-consultation`}>{copy.nav.book}</Link>
          <button className="menu-button" type="button" onClick={() => setOpen(v => !v)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close menu" : "Open menu"}>{open ? <X size={20}/> : <Menu size={20}/>}</button>
        </div>
      </div>
      {open && <div className="mobile-drawer bg-amber-50" onClick={() => setOpen(false)}>
        <div className="mobile-panel bg-amber-50" id="mobile-navigation" onClick={e => e.stopPropagation()}>
          <nav aria-label="Mobile navigation" className=" bg-amber-50">
            {navItems.map(([key, href]) => <Link onClick={() => setOpen(false)} key={key} className="nav-link" href={`/${locale}${href}`}>{copy.nav[key]}</Link>)}
            <Link onClick={() => setOpen(false)} className="btn btn-primary" href={`/${locale}/book-consultation`}><CalendarDays size={17}/>{copy.nav.book}</Link>
          </nav>
          <div className="mobile-langs"><LanguageLinks locale={locale}/></div>
        </div>
      </div>}
    </header>
  );
}

function LanguageSwitcher({ locale }: { locale: Locale }) {
  return <div className="desktop-langs" aria-label="Language"><LanguageLinks locale={locale}/></div>;
}

function LanguageLinks({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  return <>{(["en","fa","ar"] as Locale[]).map(lang => {
    const serviceDetail=pathname?.match(/^\/(en|fa|ar)\/services\/[^/]+/); const blogDetail=pathname?.match(/^\/(en|fa|ar)\/blog\/[^/]+/);
    const href = serviceDetail ? `/${lang}/services` : blogDetail ? `/${lang}/blog` : pathname?.replace(/^\/(en|fa|ar)(?=\/|$)/, `/${lang}`) || `/${lang}`;
    return <Link key={lang} className={`lang-chip ${locale === lang ? "active" : ""}`} href={href}>{lang === "en" ? "English" : lang === "fa" ? "فارسی" : "العربية"}</Link>;
  })}</>;
}

export function StickyMobileActions({ locale, settings }: { locale: Locale; settings: PracticeSettings }) {
  const copy = copyByLocale[locale];
  return <div className="mobile-actions" aria-label="Contact actions">
    {settings.phone&&<a className="mobile-action" href={`tel:${settings.phone.replace(/\s/g,"")}`}><Phone size={18}/><span>{locale === "en" ? "Call" : locale === "fa" ? "تماس" : "اتصال"}</span></a>}
    {settings.whatsapp&&<a className="mobile-action" href={`https://wa.me/${settings.whatsapp.replace(/\D/g,"")}`} target="_blank" rel="noreferrer"><MessageCircle size={18}/><span>WhatsApp</span></a>}
    <Link className="mobile-action primary" href={`/${locale}/book-consultation`}><CalendarDays size={18}/><span>{copy.nav.book}</span></Link>
  </div>;
}

export function SiteFooter({ locale, settings }: { locale: Locale; settings: PracticeSettings }) {
  const copy = copyByLocale[locale];
  return <footer className="footer"><div className="container footer-grid">
    <div><div className="brand"><span className="brand-mark">م</span><span className="brand-copy"><strong>Dr. Mahdavi</strong><span style={{color:"#bfd8df"}}>ENT & Facial Aesthetic Surgeon</span></span></div><p>Medical information on this website is general and does not replace personal medical advice.</p></div>
    <div><strong>{locale === "fa" ? "دسترسی سریع" : locale === "ar" ? "روابط سريعة" : "Quick links"}</strong><div className="footer-links"><Link href={`/${locale}/services`}>{copy.nav.services}</Link><Link href={`/${locale}/doctor`}>{copy.nav.doctor}</Link><Link href={`/${locale}/faq`}>{copy.nav.faq}</Link></div></div>
    <div><strong>{copy.nav.contact}</strong><div className="footer-links">{settings.address&&<span>{settings.address}</span>}{settings.email&&<a href={`mailto:${settings.email}`}>{settings.email}</a>}{settings.hours&&<span>{settings.hours}</span>}</div></div>
    <div><strong>{locale === "fa" ? "حقوقی" : locale === "ar" ? "قانوني" : "Legal"}</strong><div className="footer-links"><Link href={`/${locale}/privacy`}>Privacy</Link><Link href={`/${locale}/cookie-policy`}>Cookies</Link><Link href={`/${locale}/medical-disclaimer`}>Medical disclaimer</Link><Link href={`/${locale}/legal`}>Legal notice</Link></div></div>
  </div></footer>;
}
