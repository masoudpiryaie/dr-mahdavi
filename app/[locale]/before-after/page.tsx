import { Suspense } from "react";
import { notFound } from "next/navigation";
import { GalleryClient } from "@/components/gallery/gallery-client";
import { GalleryGridSkeleton } from "@/components/loading/loading-system";
import { ContentSection, MedicalDisclaimer, PageHero } from "@/components/page-primitives";
import { copyByLocale, isLocale } from "@/lib/site-content";
import { getCases } from "@/lib/api/content";

export default async function GalleryPage({params}:{params:Promise<{locale:string}>}) { const {locale}=await params; if(!isLocale(locale)) notFound(); const copy=copyByLocale[locale]; const cases=await getCases(locale); return <main><PageHero locale={locale} eyebrow={copy.pages.galleryEyebrow} title={copy.labels.results} text={copy.labels.resultsText}/><ContentSection><Suspense fallback={<GalleryGridSkeleton/>}><GalleryClient locale={locale} items={cases}/></Suspense><div style={{marginTop:28}}><MedicalDisclaimer locale={locale}/></div></ContentSection></main>; }
