import { notFound } from "next/navigation"; import { LegalPage } from "@/components/legal-page"; import { isLocale } from "@/lib/site-content";
export default async function Page({params}:{params:Promise<{locale:string}>}){const {locale}=await params;if(!isLocale(locale))notFound();return <LegalPage locale={locale} kind="cookies"/>}
