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
        <Link className="brand" href={`/${locale}`} aria-label={copy.brand.homeLabel}>
          <span className="brand-mark" aria-hidden>{copy.brand.mark}</span>
          <span className="brand-copy"><strong>{copy.brand.name}</strong><span>{copy.brand.subtitle}</span></span>
        </Link>
        <nav className="desktop-nav" aria-label={copy.a11y.mainNavigation}>
          {navItems.map(([key, href]) => <Link key={key} className="nav-link" href={`/${locale}${href}`}>{copy.nav[key]}</Link>)}
        </nav>
        <div className="header-actions">
          <LanguageSwitcher locale={locale} />
          <Link className="btn btn-primary desktop-book" href={`/${locale}/book-consultation`}>{copy.nav.book}</Link>
          <button className="menu-button" type="button" onClick={() => setOpen(v => !v)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? copy.a11y.closeMenu : copy.a11y.openMenu}>{open ? <X size={20}/> : <Menu size={20}/>}</button>
        </div>
      </div>
      {open && <div className="mobile-drawer" onClick={() => setOpen(false)}>
        <div className="mobile-panel" id="mobile-navigation" onClick={e => e.stopPropagation()}>
          <nav aria-label={copy.a11y.mobileNavigation}>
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
  const copy = copyByLocale[locale];
  return <div className="desktop-langs" aria-label={copy.language.label}><LanguageLinks locale={locale}/></div>;
}

function LanguageLinks({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const copy = copyByLocale[locale];
  return <>{(["en","fa","ar"] as Locale[]).map(lang => {
    const serviceDetail=pathname?.match(/^\/(en|fa|ar)\/services\/[^/]+/); const blogDetail=pathname?.match(/^\/(en|fa|ar)\/blog\/[^/]+/);
    const href = serviceDetail ? `/${lang}/services` : blogDetail ? `/${lang}/blog` : pathname?.replace(/^\/(en|fa|ar)(?=\/|$)/, `/${lang}`) || `/${lang}`;
    return <Link key={lang} className={`lang-chip ${locale === lang ? "active" : ""}`} href={href}>{copy.language[lang]}</Link>;
  })}</>;
}

export function StickyMobileActions({ locale, settings }: { locale: Locale; settings: PracticeSettings }) {
  const copy = copyByLocale[locale];
  return <div className="mobile-actions" aria-label={copy.a11y.contactActions}>
    {settings.phone&&<a className="mobile-action" href={`tel:${settings.phone.replace(/\s/g,"")}`}><Phone size={18}/><span>{copy.common.call}</span></a>}
    {settings.whatsapp&&<a className="mobile-action" href={`https://wa.me/${settings.whatsapp.replace(/\D/g,"")}`} target="_blank" rel="noreferrer"><MessageCircle size={18}/><span>{copy.common.whatsapp}</span></a>}
    <Link className="mobile-action primary" href={`/${locale}/book-consultation`}><CalendarDays size={18}/><span>{copy.nav.book}</span></Link>
  </div>;
}

export function SiteFooter({ locale, settings }: { locale: Locale; settings: PracticeSettings }) {
  const copy = copyByLocale[locale];
  return <footer className="footer"><div className="container footer-grid">
    <div><div className="brand"><span className="brand-mark">{copy.brand.mark}</span><span className="brand-copy"><strong>{copy.brand.name}</strong><span style={{color:"#bfd8df"}}>{copy.brand.subtitle}</span></span></div><p>{copy.footer.medicalInfo}</p></div>
    <div><strong>{copy.footer.quickLinks}</strong><div className="footer-links"><Link href={`/${locale}/services`}>{copy.nav.services}</Link><Link href={`/${locale}/doctor`}>{copy.nav.doctor}</Link><Link href={`/${locale}/faq`}>{copy.nav.faq}</Link></div></div>
    <div><strong>{copy.nav.contact}</strong><div className="footer-links">{settings.address&&<span>{settings.address}</span>}{settings.email&&<a href={`mailto:${settings.email}`}>{settings.email}</a>}{settings.hours&&<span>{settings.hours}</span>}</div></div>
    <div><strong>{copy.footer.legal}</strong><div className="footer-links"><Link href={`/${locale}/privacy`}>{copy.footer.privacy}</Link><Link href={`/${locale}/cookie-policy`}>{copy.footer.cookies}</Link><Link href={`/${locale}/medical-disclaimer`}>{copy.footer.medicalDisclaimer}</Link><Link href={`/${locale}/legal`}>{copy.footer.legalNotice}</Link></div></div>
  </div></footer>;
}
