import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, CheckCircle2, HeartPulse, ShieldCheck } from "lucide-react";
import type { Locale } from "@/lib/site-content";
import { copyByLocale, type Service } from "@/lib/site-content";
import { ReviewCarousel } from "@/components/home/review-carousel";
import { getCases, getContentPage, getDoctor, getFaqs, getPosts, getReviews, getServices, stripHtml } from "@/lib/api/content";

export async function HomePage({ locale }: { locale: Locale }) {
  const copy=copyByLocale[locale];
  const [services,faqs,reviews,posts,cases,doctor,home]=await Promise.all([getServices(locale),getFaqs(locale),getReviews(locale),getPosts(locale),getCases(locale),getDoctor(locale),getContentPage(locale,"home")]);
  const heroTitle=home?.title||copy.nav.home; const heroText=home?.excerpt||""; const heroImage=home?.featuredImage||doctor?.featuredImage;
  const doctorText=doctor?(doctor.excerpt||doctor.summary||stripHtml(doctor.content)):"";
  return <main>
    <section className="hero"><div className="container hero-grid"><div className="hero-copy"><span className="eyebrow"><ShieldCheck size={15}/>{copy.hero.badge}</span><h1 className="title">{heroTitle}</h1><p className="lead">{heroText}</p><div className="hero-actions"><Link className="btn btn-primary" href={`/${locale}/book-consultation`}><CalendarDays size={18}/>{copy.hero.book}</Link><Link className="btn btn-secondary" href={`/${locale}/before-after`}>{copy.hero.gallery}<ArrowRight size={17}/></Link></div><div className="trust-mini"><span><CheckCircle2 size={15}/> Clear consultation</span><span><CheckCircle2 size={15}/> Responsible expectations</span><span><CheckCircle2 size={15}/> Follow-up focused</span></div></div><div className="hero-media">{heroImage&&<Image src={heroImage} alt={doctor?.title||"Dr. Mahdavi practice"} fill priority unoptimized sizes="(max-width: 700px) 100vw, 48vw"/>}</div></div></section>
    <div className="container trust-strip"><div className="trust-grid">{copy.trust.map(([a,b])=><div className="trust-item" key={a}><strong>{a}</strong><span>{b}</span></div>)}</div></div>

    <section className="section"><div className="container"><div className="section-head row"><div><span className="eyebrow">{copy.labels.featured}</span><h2 className="section-title" style={{margin:"9px 0 0"}}>{copy.labels.featured}</h2></div><p className="lead">{copy.labels.featuredText}</p></div><div className="card-grid">{services.slice(0,6).map((service)=><ServiceCard locale={locale} service={service} key={service.slug}/>)}</div>{!services.length&&<div className="content-card muted">No services have been published for this language yet.</div>}</div></section>

    {home?.content&&<section className="section soft-section"><div className="container"><article className="legal prose" dangerouslySetInnerHTML={{__html:home.content}}/></div></section>}

    <section className="section"><div className="container doctor-block"><div className="doctor-photo" style={{position:"relative"}}>{doctor?.featuredImage&&<Image src={doctor.featuredImage} alt={doctor.title||copy.labels.doctor} fill unoptimized sizes="(max-width:700px) 100vw, 45vw" style={{objectFit:"cover",objectPosition:"63% center"}}/>}</div><div><span className="eyebrow">{copy.labels.doctor}</span><h2 className="section-title" style={{margin:"10px 0 16px"}}>{doctor?.title||copy.nav.doctor}</h2>{doctorText?<p className="lead">{doctorText}</p>:<p className="muted">The doctor profile has not been published for this language yet.</p>}<Link className="btn btn-secondary" href={`/${locale}/doctor`}>{copy.labels.readProfile}<ArrowRight size={17}/></Link></div></div></section>

    <section className="section soft-section"><div className="container"><div className="section-head row"><div><span className="eyebrow">Clinical gallery</span><h2 className="section-title" style={{margin:"9px 0 0"}}>{copy.labels.results}</h2></div><div><p className="lead">{copy.labels.resultsText}</p><Link className="btn btn-ghost" href={`/${locale}/before-after`}>{copy.labels.viewGallery}<ArrowRight size={16}/></Link></div></div><div className="case-row">{cases.slice(0,3).map(item=><article className="case-card" key={item.id}><div className="case-visual"><div className="case-half" style={item.beforeImage?{backgroundImage:`url(${item.beforeImage})`,backgroundSize:"cover",backgroundPosition:"center"}:undefined}><span className="case-label">{copy.labels.before}</span></div><div className="case-half" style={item.afterImage?{backgroundImage:`url(${item.afterImage})`,backgroundSize:"cover",backgroundPosition:"center"}:undefined}><span className="case-label">{copy.labels.after}</span></div></div><div className="case-body"><h3>{item.title}</h3><p>{item.summary}</p></div></article>)}</div>{!cases.length&&<div className="content-card muted">No approved before-and-after cases have been published for this language yet.</div>}</div></section>

    <section className="section"><div className="container"><div className="section-head row"><div><span className="eyebrow">FAQ</span><h2 className="section-title" style={{margin:"9px 0 0"}}>{copy.labels.faq}</h2></div><p className="lead">{copy.labels.faqText}</p></div><div className="faq-list">{faqs.slice(0,4).map(item=><details key={item.id}><summary>{item.q}<span aria-hidden>+</span></summary><p>{item.a}</p></details>)}</div><div style={{marginTop:18}}><Link className="btn btn-secondary" href={`/${locale}/faq`}>{copy.labels.allFaq}</Link></div></div></section>

    <section className="section soft-section"><div className="container"><div className="section-head"><span className="eyebrow">Patient feedback</span><h2 className="section-title">Reviews</h2></div><ReviewCarousel locale={locale} reviews={reviews}/></div></section>

    <section className="section"><div className="container"><div className="section-head"><span className="eyebrow">Medical journal</span><h2 className="section-title">{copy.labels.journal}</h2><p className="lead">{copy.labels.journalText}</p></div><div className="blog-grid">{posts.slice(0,3).map(post=><Link className="blog-card" href={`/${locale}/blog/${post.slug}`} key={post.slug}><div className="blog-thumb">{post.featuredImage?<Image src={post.featuredImage} alt="" fill unoptimized sizes="(max-width:700px) 100vw, 33vw" style={{objectFit:"cover"}}/>:<HeartPulse size={34}/>}</div><div className="blog-body">{post.category&&<small>{post.category}</small>}<h3>{post.title}</h3><p>{post.excerpt}</p></div></Link>)}</div></div></section>
    <div className="container"><section className="cta-band"><div><h2>{copy.labels.contactTitle}</h2><p>{copy.labels.contactText}</p></div><Link className="btn btn-primary" href={`/${locale}/book-consultation`}>{copy.hero.book}<ArrowRight size={17}/></Link></section></div>
  </main>;
}

function ServiceCard({locale,service}:{locale:Locale;service:Service&{featuredImage?:string|null}}) {
  return <Link className="treatment-card" href={`/${locale}/services/${service.slug}`}>{service.featuredImage&&<Image src={service.featuredImage} alt={service.title} fill unoptimized sizes="(max-width:700px) 100vw, (max-width:1050px) 50vw, 33vw"/>}<div className="treatment-copy"><h3>{service.title}</h3><p>{service.short}</p></div></Link>;
}
