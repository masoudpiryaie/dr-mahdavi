import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomePage } from "@/components/home-page";
import { isLocale } from "@/lib/site-content";

export const metadata: Metadata = { title: "ENT & Facial Aesthetic Surgeon" };

export default async function LocalizedHome({ params }: { params: Promise<{locale:string}> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <HomePage locale={locale}/>;
}
