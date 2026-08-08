import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContentSection, PageHero } from "@/components/page-primitives";
import { copyByLocale, isLocale } from "@/lib/site-content";
import { getServices } from "@/lib/api/content";

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const copy = copyByLocale[locale];
  const services = await getServices(locale);
  return <main><PageHero locale={locale} eyebrow="ENT care" title={copy.nav.services} text={copy.labels.featuredText}/><ContentSection>
    {services.length ? <div className="card-grid">{services.map((service) => <Link className="treatment-card" href={`/${locale}/services/${service.slug}`} key={service.slug}>
      {service.featuredImage&&<Image unoptimized fill src={service.featuredImage} alt={service.title} style={{objectFit:"cover"}}/>}
      <div className="treatment-copy"><h3>{service.title}</h3><p>{service.short}</p></div>
    </Link>)}</div> : <div className="content-card muted">No services have been published for this language yet.</div>}
  </ContentSection></main>;
}
