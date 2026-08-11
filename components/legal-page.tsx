import type { Locale } from "@/lib/site-content";
import { ContentSection, PageHero } from "@/components/page-primitives";
import { getContentPage } from "@/lib/api/content";
import { copyByLocale } from "@/lib/site-content";

type LegalKind="privacy"|"cookies"|"medical"|"legal";
const keys:Record<LegalKind,string>={privacy:"privacy",cookies:"cookie-policy",medical:"medical-disclaimer",legal:"legal"};

export async function LegalPage({locale,kind}:{locale:Locale;kind:LegalKind}) {
  const item=await getContentPage(locale,keys[kind]);
  const copy=copyByLocale[locale];
  return <main><PageHero locale={locale} eyebrow={copy.legal.eyebrow} title={item?.title||copy.legal.fallbackTitle} text={item?.excerpt||""}/><ContentSection>{item?<article className="legal prose" dangerouslySetInnerHTML={{__html:item.content}}/>:<div className="content-card muted">{copy.empty.legal}</div>}</ContentSection></main>;
}
