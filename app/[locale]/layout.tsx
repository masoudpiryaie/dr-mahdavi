import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import type { Metadata } from "next";
import { SiteFooter, SiteHeader, StickyMobileActions } from "@/components/site-chrome";
import { Providers } from "@/components/providers";
import { RouteProgressBar } from "@/components/loading/loading-system";
import { isLocale, locales, rtlLocales } from "@/lib/site-content";
import { FloatingAssistant } from "@/components/chatbot/floating-assistant";
import { getSettings } from "@/lib/api/content";
import { copyByLocale } from "@/lib/site-content";

export function generateStaticParams() { return locales.map(locale => ({ locale })); }

export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{const {locale}=await params;if(!isLocale(locale))return {};const base=(process.env.NEXT_PUBLIC_SITE_URL||"https://drmahdavi-ent.com").replace(/\/$/,"");return {alternates:{canonical:`${base}/${locale}`,languages:{en:`${base}/en`,fa:`${base}/fa`,ar:`${base}/ar`}}};}

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{locale:string}> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const settings = await getSettings();
  const copy=copyByLocale[locale];
  const base=(process.env.NEXT_PUBLIC_SITE_URL||"https://drmahdavi-ent.com").replace(/\/$/,"");
  const physicianSchema={"@context":"https://schema.org","@type":"Physician",name:copy.brand.name,url:`${base}/${locale}`,medicalSpecialty:copy.seo.specialty};
  return <Providers><div className="shell" dir={rtlLocales.includes(locale) ? "rtl" : "ltr"} lang={locale}><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(physicianSchema)}}/><RouteProgressBar locale={locale}/><SiteHeader locale={locale}/>{children}<SiteFooter locale={locale} settings={settings}/><StickyMobileActions locale={locale} settings={settings}/>{process.env.NEXT_PUBLIC_ENABLE_CHATBOT==="true"&&<FloatingAssistant locale={locale}/>}</div></Providers>;
}
