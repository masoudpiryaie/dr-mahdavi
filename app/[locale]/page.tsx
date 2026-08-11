import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomePage } from "@/components/home-page";
import { copyByLocale, isLocale } from "@/lib/site-content";

export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{
  const {locale}=await params;
  if(!isLocale(locale)) return {};
  return {title:copyByLocale[locale].seo.homeTitle};
}

export default async function LocalizedHome({ params }: { params: Promise<{locale:string}> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <HomePage locale={locale}/>;
}
