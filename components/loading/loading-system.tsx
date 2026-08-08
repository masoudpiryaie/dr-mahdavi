"use client";

import { useEffect, useState, type ButtonHTMLAttributes, type ReactNode } from "react";
import { LoaderCircle, RotateCcw } from "lucide-react";

export function RouteProgressBar() {
  const [active,setActive]=useState(false);
  useEffect(() => {
    const onClick=(event:MouseEvent)=>{ const target=(event.target as HTMLElement).closest("a"); if(target && target.origin===location.origin && !target.hash) { setActive(true); window.setTimeout(()=>setActive(false),900); } };
    document.addEventListener("click",onClick);
    return () => document.removeEventListener("click",onClick);
  },[]);
  return active ? <div className="route-progress" role="status" aria-live="polite"><span className="sr-only">Loading...</span></div> : null;
}

export function LoadingButton({ loading, loadingLabel="Loading...", children, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean; loadingLabel?: string; children: ReactNode }) {
  return <button {...props} disabled={props.disabled || loading} aria-busy={loading} className={`${props.className ?? ""} btn`}><span style={{display:"inline-flex",alignItems:"center",gap:8,visibility:loading?"hidden":"visible"}}>{children}</span>{loading && <span style={{position:"absolute",display:"inline-flex",alignItems:"center",gap:7}}><LoaderCircle size={17} className="spinner"/>{loadingLabel}</span>}</button>;
}

export function SectionSkeleton({ rows=3 }: { rows?: number }) { return <div aria-busy="true" role="status" style={{display:"grid",gap:12}}>{Array.from({length:rows}).map((_,i)=><div className="skeleton" style={{height:i===0?30:80}} key={i}/>)}</div>; }
export const FeaturedTreatmentsSkeleton=SectionSkeleton;
export const BeforeAfterPreviewSkeleton=SectionSkeleton;
export const ReviewCarouselSkeleton=SectionSkeleton;
export const FAQPreviewSkeleton=SectionSkeleton;
export const BlogPreviewSkeleton=SectionSkeleton;
export const DoctorSummarySkeleton=SectionSkeleton;
export const GalleryGridSkeleton=SectionSkeleton;
export const RelatedArticlesSkeleton=SectionSkeleton;
export const ConsultationInfoSkeleton=SectionSkeleton;

export function SectionErrorState({ message="Could not load this section.", onRetry }: { message?:string; onRetry?:()=>void }) { return <div className="content-card" role="alert"><p>{message}</p>{onRetry && <button className="btn btn-secondary" type="button" onClick={onRetry}><RotateCcw size={16}/>Retry</button>}</div>; }
export function EmptyState({ children="No content yet." }: {children?:ReactNode}) { return <div className="content-card muted">{children}</div>; }
export const AsyncSection = ({children}:{children:ReactNode}) => <div aria-live="polite">{children}</div>;
export const SectionLoadingOverlay = () => <div style={{position:"absolute",inset:0,background:"rgba(255,255,255,.65)",display:"grid",placeItems:"center"}} role="status"><LoaderCircle size={22}/></div>;
export const RetryButton = ({onClick}:{onClick:()=>void}) => <button type="button" className="btn btn-secondary" onClick={onClick}><RotateCcw size={16}/>Retry</button>;
export const SubmitButton = LoadingButton;
export const IconLoadingButton = LoadingButton;
export const GlobalRouteLoadingOverlay = () => null;
export const PendingNavigationButton = LoadingButton;
